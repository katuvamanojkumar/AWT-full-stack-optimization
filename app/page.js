import dynamic from "next/dynamic";

const StudentInfo = dynamic(
  () => import("./components/StudentInfo"),
  {
    loading: () => <p>Loading component...</p>,
  }
);

export default function Home() {
  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Full-Stack Application</h1>
      <p>
        Bundle optimization and environment management demonstration.
      </p>

      <h2>Environment Variable</h2>
      <p>
        API URL: {process.env.NEXT_PUBLIC_API_URL}
      </p>

      <StudentInfo />
    </main>
  );
}
