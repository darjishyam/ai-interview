async function test() {
  const apiKey = "AIzaSyBqcDm6BEsVBrMsSDWaeH9wdfoyU7-VJtU";
  console.log("Fetching available models...");
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const data = await res.json();
    console.log("MODELS:", data.models?.map(m => m.name).join(", ") || data);
  } catch (err) {
    console.error(err);
  }
}
test();
