'use client'

import { useSession, signIn, signOut } from 'next-auth/react'
import { useState } from 'react'

export default function Home() {
  const { data: session, status } = useSession()
  const [commitCount, setCommitCount] = useState(100)
  const [repoName, setRepoName] = useState('learning-journey-2026')
  const [isLoading, setIsLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [repoUrl, setRepoUrl] = useState('')
  const [error, setError] = useState('')

  const handleGenerateCommits = async () => {
    if (!session?.accessToken) return

    setIsLoading(true)
    setProgress(0)
    setRepoUrl('')
    setError('')

    // Estimate time based on commit count (roughly 0.5-1s per commit)
    const estimatedTime = commitCount * 800 // milliseconds
    const updateInterval = 500 // Update every 500ms
    const incrementPerUpdate = 90 / (estimatedTime / updateInterval) // Progress to 90%

    // Simulate realistic progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev // Cap at 90% until actual completion
        const newProgress = prev + incrementPerUpdate
        return Math.min(newProgress, 90)
      })
    }, updateInterval)

    try {
      const response = await fetch('/api/create-commits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          commitCount,
          repoName,
          accessToken: session.accessToken,
        }),
      })

      const data = await response.json()

      clearInterval(progressInterval)

      if (data.success) {
        setProgress(100)
        setRepoUrl(data.repoUrl)

        // Redirect to repo after 2 seconds
        setTimeout(() => {
          window.location.href = data.repoUrl
        }, 2000)
      } else {
        setError(data.error || 'Failed to create commits')
        setProgress(0)
      }
    } catch (error) {
      clearInterval(progressInterval)
      console.error('Error:', error)
      setError('Failed to create commits. Please try again.')
      setProgress(0)
    } finally {
      setIsLoading(false)
    }
  }

  if (status === 'loading') {
    return (
      <div className='min-h-screen flex items-center justify-center bg-slate-50'>
        <div className='flex flex-col items-center gap-3'>
          <div className='w-8 h-8 border-4 border-slate-300 border-t-slate-600 rounded-full animate-spin'></div>
          <p className='text-slate-600 text-sm font-medium'>Loading...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className='min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4'>
        {/* Logo/Brand */}
        <div className='mb-8 text-center'>
          <div className='inline-flex items-center justify-center w-16 h-16 bg-slate-900 rounded-2xl mb-4'>
            <svg
              className='w-8 h-8 text-white'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z'
              />
            </svg>
          </div>
          <h1 className='text-3xl font-bold text-slate-900 mb-2'>Easy Commit Booster</h1>
          <p className='text-slate-600 max-w-md'>
            Automate your GitHub commits and build your developer profile effortlessly
          </p>
        </div>

        {/* Login Card */}
        <div className='w-full max-w-md bg-white rounded-xl shadow-sm border border-slate-200 p-8'>
          <button
            onClick={() => signIn('github')}
            className='w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-3 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 cursor-pointer'
          >
            <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
              <path d='M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' />
            </svg>
            Connect with GitHub
          </button>

          <p className='text-xs text-slate-500 text-center mt-4'>
            We only request public_repo access to create commits
          </p>
        </div>

        {/* Features */}
        <div className='mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl'>
          <div className='text-center'>
            <div className='inline-flex items-center justify-center w-12 h-12 bg-emerald-100 rounded-lg mb-3'>
              <svg
                className='w-6 h-6 text-emerald-600'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M5 13l4 4L19 7'
                />
              </svg>
            </div>
            <h3 className='font-semibold text-slate-900 mb-1'>Quick Setup</h3>
            <p className='text-sm text-slate-600'>Connect in seconds, no complex configuration</p>
          </div>
          <div className='text-center'>
            <div className='inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-3'>
              <svg
                className='w-6 h-6 text-blue-600'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M13 10V3L4 14h7v7l9-11h-7z'
                />
              </svg>
            </div>
            <h3 className='font-semibold text-slate-900 mb-1'>Automated</h3>
            <p className='text-sm text-slate-600'>Generate up to 500 commits automatically</p>
          </div>
          <div className='text-center'>
            <div className='inline-flex items-center justify-center w-12 h-12 bg-violet-100 rounded-lg mb-3'>
              <svg
                className='w-6 h-6 text-violet-600'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
                />
              </svg>
            </div>
            <h3 className='font-semibold text-slate-900 mb-1'>Safe & Secure</h3>
            <p className='text-sm text-slate-600'>Your data stays private and secure</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-slate-50'>
      {/* Header */}
      <header className='bg-white border-b border-slate-200'>
        <div className='container mx-auto px-4 py-4'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center'>
                <svg
                  className='w-5 h-5 text-white'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z'
                  />
                </svg>
              </div>
              <div>
                <h1 className='font-semibold text-slate-900'>Easy Commit Booster</h1>
              </div>
            </div>

            <div className='flex items-center gap-4'>
              <div className='flex items-center gap-3'>
                <img
                  src={session.user?.image || ''}
                  alt='Avatar'
                  className='w-9 h-9 rounded-full border-2 border-slate-200'
                />
                <div className='hidden sm:block'>
                  <p className='text-sm font-medium text-slate-900'>{session.user?.name}</p>
                  <p className='text-xs text-slate-500'>@{session.user?.email}</p>
                </div>
              </div>
              <button
                onClick={() => signOut()}
                className='text-slate-600 hover:text-slate-900 px-3 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 rounded-md cursor-pointer'
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className='container mx-auto px-4 py-8 max-w-2xl'>
        {!repoUrl ? (
          <div className='bg-white rounded-xl shadow-sm border border-slate-200 p-8'>
            <div className='mb-8'>
              <h2 className='text-2xl font-bold text-slate-900 mb-2'>Generate Commits</h2>
              <p className='text-slate-600'>
                Create automated commits to boost your GitHub profile
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className='mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3'>
                <svg
                  className='w-5 h-5 text-red-600 flex-shrink-0 mt-0.5'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
                  />
                </svg>
                <div>
                  <p className='text-sm font-medium text-red-800'>Error</p>
                  <p className='text-sm text-red-700 mt-1'>{error}</p>
                </div>
              </div>
            )}

            {/* Repo Name Input */}
            <div className='mb-6'>
              <label className='block text-sm font-semibold text-slate-700 mb-2'>
                Repository Name
              </label>
              <input
                type='text'
                value={repoName}
                onChange={(e) => setRepoName(e.target.value)}
                className='w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent text-slate-900 placeholder-slate-400 transition-all duration-200'
                placeholder='learning-journey-2026'
                disabled={isLoading}
              />
              <p className='mt-1.5 text-xs text-slate-500'>
                A new public repository will be created if it doesn't exist
              </p>
            </div>

            {/* Commit Count Slider */}
            <div className='mb-8'>
              <label className='block text-sm font-semibold text-slate-700 mb-2'>
                Number of Commits
              </label>
              <div className='flex items-center gap-4'>
                <input
                  type='range'
                  min='50'
                  max='500'
                  value={commitCount}
                  onChange={(e) => setCommitCount(Number(e.target.value))}
                  className='flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900'
                  disabled={isLoading}
                />
                <div className='min-w-[60px] px-3 py-1.5 bg-slate-100 rounded-lg'>
                  <span className='text-sm font-semibold text-slate-900'>{commitCount}</span>
                </div>
              </div>
              <div className='flex justify-between text-xs text-slate-500 mt-1.5'>
                <span>50 commits</span>
                <span>500 commits</span>
              </div>
            </div>

            {/* Progress Bar */}
            {isLoading && (
              <div className='mb-6'>
                <div className='flex items-center justify-between mb-2'>
                  <span className='text-sm font-medium text-slate-700'>Creating commits...</span>
                  <span className='text-sm font-semibold text-slate-900'>{progress}%</span>
                </div>
                <div className='h-2 bg-slate-200 rounded-full overflow-hidden'>
                  <div
                    className='h-full bg-emerald-500 transition-all duration-300 ease-out'
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Generate Button */}
            <button
              onClick={handleGenerateCommits}
              disabled={isLoading || !repoName.trim()}
              className='w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 cursor-pointer flex items-center justify-center gap-2'
            >
              {isLoading ? (
                <>
                  <div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin'></div>
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M13 10V3L4 14h7v7l9-11h-7z'
                    />
                  </svg>
                  <span>Generate Commits</span>
                </>
              )}
            </button>
          </div>
        ) : (
          /* Success Screen */
          <div className='bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center'>
            <div className='inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4'>
              <svg
                className='w-8 h-8 text-emerald-600'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M5 13l4 4L19 7'
                />
              </svg>
            </div>
            <h2 className='text-2xl font-bold text-slate-900 mb-2'>Success!</h2>
            <p className='text-slate-600 mb-6'>
              Successfully created{' '}
              <span className='font-semibold text-slate-900'>{commitCount} commits</span> in your
              repository
            </p>
            <a
              href={repoUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 cursor-pointer'
            >
              <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14'
                />
              </svg>
              View Repository
            </a>
            <p className='text-sm text-slate-500 mt-4'>Redirecting to your repository...</p>
          </div>
        )}
      </main>
    </div>
  )
}
