import db from "@/lib/prisma";


export default async function Home() {
  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1 className="text-4xl font-bold">Welcome to Socially!</h1>
        <p className="mt-4 text-lg text-gray-600">
          Connect with friends and share your moments.
        </p>
      </div>
    </>
  );
}
