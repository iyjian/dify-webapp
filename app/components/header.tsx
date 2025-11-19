import type { FC } from 'react'
import React from 'react'
import { Bars3Icon, PencilSquareIcon } from '@heroicons/react/24/solid'

export interface IHeaderProps {
  title: string
  isMobile?: boolean
  onShowSideBar?: () => void
  onCreateNewChat?: () => void
}

const Header: FC<IHeaderProps> = ({
  title,
  isMobile,
  onShowSideBar,
  onCreateNewChat,
}) => {
  return (
    <div className="shrink-0 flex items-center justify-between h-14 px-4 bg-blue-600 shadow-md">
      {/* Left mobile menu button */}
      {isMobile
        ? (
          <button
            className="flex items-center justify-center h-10 w-10 rounded-xl hover:bg-blue-600 transition"
            onClick={() => onShowSideBar?.()}
          >
            <Bars3Icon className="h-5 w-5 text-gray-100" />
          </button>
        )
        : (
          <div className="w-10" />
        )}

      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img
          className="h-10 rounded-md bg-white p-1 shadow-sm"
          src="https://admin.tiusolution.com/minio-img/test/a5219b88c251357637ad361726e631ed.png"
          alt="logo"
        />
      </div>

      {/* Title block */}
      <div className="flex flex-col items-end text-white text-right leading-tight">
        <span className="text-xs opacity-80">上海信息技术学校</span>
        <span className="text-sm font-bold max-w-[260px] md:max-w-[260px]">{title}</span>
      </div>

      {/* Right action button */}
      {isMobile
        ? (
          <button
            className="flex items-center justify-center h-10 w-10 rounded-xl hover:bg-indigo-600 transition"
            onClick={() => onCreateNewChat?.()}
          >
            <PencilSquareIcon className="h-5 w-5 text-gray-100" />
          </button>
        )
        : (
          <div className="w-10" />
        )}
    </div>
  )
}

export default React.memo(Header)
