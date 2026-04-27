import { NextRequest, NextResponse } from 'next/server'
import { Octokit } from '@octokit/rest'

export async function POST(request: NextRequest) {
  try {
    const { commitCount, repoName, accessToken } = await request.json()

    if (!accessToken || !repoName || !commitCount) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const octokit = new Octokit({
      auth: accessToken,
    })

    // Get authenticated user
    const { data: user } = await octokit.users.getAuthenticated()
    const username = user.login

    // Create or get repository
    let repo
    try {
      // Try to get existing repo
      const { data } = await octokit.repos.get({
        owner: username,
        repo: repoName,
      })
      repo = data
    } catch (error: any) {
      if (error.status === 404) {
        // Create new repo if not exists
        const { data } = await octokit.repos.createForAuthenticatedUser({
          name: repoName,
          description: 'Learning journey - Auto-generated commits',
          private: false,
          auto_init: true,
        })
        repo = data

        // Wait a bit for repo initialization
        await new Promise((resolve) => setTimeout(resolve, 2000))
      } else {
        throw error
      }
    }

    // Get the default branch reference
    const { data: refData } = await octokit.git.getRef({
      owner: username,
      repo: repoName,
      ref: `heads/${repo.default_branch}`,
    })

    let currentSha = refData.object.sha

    // Create commits
    for (let i = 0; i < commitCount; i++) {
      const dayNum = i + 1
      const fileName = `daily-notes/day-${dayNum}.md`
      const content = `# Day ${dayNum}\n\n## Learning Progress\n\nToday I learned something new and made progress on my journey.\n\n### Notes\n- Continue learning\n- Keep improving\n- Stay consistent\n\nDate: ${new Date().toISOString()}\n`
      const contentBase64 = Buffer.from(content).toString('base64')

      // Create a blob
      const { data: blobData } = await octokit.git.createBlob({
        owner: username,
        repo: repoName,
        content: contentBase64,
        encoding: 'base64',
      })

      // Get current commit
      const { data: currentCommit } = await octokit.git.getCommit({
        owner: username,
        repo: repoName,
        commit_sha: currentSha,
      })

      // Create a tree
      const { data: treeData } = await octokit.git.createTree({
        owner: username,
        repo: repoName,
        base_tree: currentCommit.tree.sha,
        tree: [
          {
            path: fileName,
            mode: '100644',
            type: 'blob',
            sha: blobData.sha,
          },
        ],
      })

      // Create commit
      const commitMessage = `Day ${dayNum}: Learning progress update`
      const { data: newCommit } = await octokit.git.createCommit({
        owner: username,
        repo: repoName,
        message: commitMessage,
        tree: treeData.sha,
        parents: [currentSha],
      })

      // Update reference
      await octokit.git.updateRef({
        owner: username,
        repo: repoName,
        ref: `heads/${repo.default_branch}`,
        sha: newCommit.sha,
      })

      currentSha = newCommit.sha

      // Small delay to avoid rate limiting
      if (i % 10 === 0) {
        await new Promise((resolve) => setTimeout(resolve, 100))
      }
    }

    return NextResponse.json({
      success: true,
      repoUrl: repo.html_url,
      message: `Successfully created ${commitCount} commits`,
    })
  } catch (error: any) {
    console.error('Error creating commits:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to create commits' },
      { status: 500 },
    )
  }
}
