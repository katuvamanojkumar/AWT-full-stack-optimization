export async function GET() {
  const students = [
    {
      id: 1,
      name: "Manoj",
      course: "CS",
    },
    {
      id: 2,
      name: "Tej",
      course: "CSE",
    },
  ];

  return Response.json(students);
}
