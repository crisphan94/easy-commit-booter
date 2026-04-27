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

  const handleGenerateCommits = async () => {
    if (!session?.accessToken) return

    setIsLoading(true)
    setProgress(0)
    setRepoUrl('')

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

      if (data.success) {
        setProgress(100)
        setRepoUrl(data.repoUrl)

        // Redirect to repo after 2 seconds
        setTimeout(() => {
          window.location.href = data.repoUrl
        }, 2000)
      } else {
        alert('Error: ' + data.error)
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to create commits')
    } finally {
      setIsLoading(false)
    }
  }

  if (status === 'loading') {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <div className='text-xl'>Loading...</div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className='min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500'>
        <div className='bg-white rounded-lg shadow-2xl p-8 max-w-md w-full mx-4'>
          <div className='text-center mb-8'>
            <h1 className='text-4xl font-bold text-gray-800 mb-2'>🚀 Easy Commit Booster</h1>
            <p className='text-gray-600'>Tự động tạo commits lên GitHub repo của bạn</p>
          </div>

          <button
            onClick={() => signIn('github')}
            className='w-full bg-gray-800 hover:bg-gray-900 text-white font-bold py-4 px-6 rounded-lg transition duration-200 flex items-center justify-center gap-2'
          >
            <svg className='w-6 h-6' fill='currentColor' viewBox='0 0 24 24'>
              <path d='M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' />
            </svg>
            Connect with GitHub
          </button>

          <p className='text-xs text-gray-500 text-center mt-4'>
            Chúng tôi chỉ yêu cầu quyền public_repo
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-500 to-purple-600'>
      <div className='container mx-auto px-4 py-8'>
        {/* Header */}
        <div className='bg-white rounded-lg shadow-lg p-6 mb-8'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-4'>
              <img
                src={session.user?.image || ''}
                alt='Avatar'
                className='w-12 h-12 rounded-full'
              />
              <div>
                <h2 className='text-xl font-bold text-gray-800'>{session.user?.name}</h2>
                <p className='text-gray-600 text-sm'>@{session.user?.email}</p>
              </div>
            </div>
            <button
              onClick={() => signOut()}
              className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-200'
            >
              Logout
            </button>
          </div>
        </div>

        {/* Main Dashboard */}
        <div className='bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto'>
          <h1 className='text-3xl font-bold text-gray-800 mb-6 text-center'>
            🎯 Tạo Commits Tự Động
          </h1>

          {!repoUrl ? (
            <>
              {/* Repo Name Input */}
              <div className='mb-6'>
                <label className='block text-gray-700 font-semibold mb-2'>Tên Repository</label>
                <input
                  type='text'
                  value={repoName}
                  onChange={(e) => setRepoName(e.target.value)}
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800'
                  placeholder='learning-journey-2026'
                />
              </div>

              {/* Commit Count Slider */}
              <div className='mb-8'>
                <label className='block text-gray-700 font-semibold mb-2'>
                  Số lượng commits: <span className='text-blue-600'>{commitCount}</span>
                </label>
                <input
                  type='range'
                  min='50'
                  max='500'
                  value={commitCount}
                  onChange={(e) => setCommitCount(Number(e.target.value))}
                  className='w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer'
                />
                <div className='flex justify-between text-sm text-gray-500 mt-1'>
                  <span>50</span>
                  <span>500</span>
                </div>
              </div>

              {/* Progress Bar */}
              {isLoading && (
                <div className='mb-6'>
                  <div className='bg-gray-200 rounded-full h-4 overflow-hidden'>
                    <div
                      className='bg-blue-500 h-full transition-all duration-300'
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className='text-center text-gray-600 mt-2'>Đang tạo commits... {progress}%</p>
                </div>
              )}

              {/* Generate Button */}
              <button
                onClick={handleGenerateCommits}
                disabled={isLoading || !repoName}
                className='w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-lg'
              >
                {isLoading ? '🔄 Đang tạo...' : '🚀 Generate Commits'}
              </button>
            </>
          ) : (
            /* Success Screen */
            <div className='text-center'>
              <div className='text-6xl mb-4'>✅</div>
              <h2 className='text-2xl font-bold text-green-600 mb-2'>Thành công!</h2>
              <p className='text-gray-600 mb-6'>Đã tạo {commitCount} commits vào repo của bạn</p>
              <a
                href={repoUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg transition duration-200'
              >
                📂 Xem Repository
              </a>
              <p className='text-sm text-gray-500 mt-4'>Đang chuyển hướng...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
