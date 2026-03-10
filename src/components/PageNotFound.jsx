import { Link } from "react-router-dom";
const PageNotFound = () => {
  return (
    <div className="min-h-screen flex flex-col mt-16 items-center">
      <h1 className="text-6xl font-bold text-gray-800 mb-4">⚠️  404</h1>
      <p className="text-2xl text-gray-600 mb-6">Page Not Found</p>
      <Link
        to="/"
        className="rounded flex text-[20px] justify-center gap-4 items-center mt-10 w-40  cursor-pointer h-12 shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
      >
        Go Home
      </Link>
    </div>
  )
}

export default PageNotFound