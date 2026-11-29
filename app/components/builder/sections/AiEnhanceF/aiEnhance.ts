export async function AIEnhance(message: string) {
  try {
    const res = await fetch("/api/EnhanceAI", {
      method: "POST",
      body: JSON.stringify({ message }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!res.ok) {
      alert("something went wrong!");
    }
    const data = await res.json();
    return data.message;
  } catch (err) {
    console.log(err);
  }
}
// Im full-stack web dev, built a lot of project, and looking
// for more, have 3+years of exp in this path, 3+years
// fundamentals, 2+years front-end, I+year backend, &
// still learning, Im really so excited to collaborate with you
