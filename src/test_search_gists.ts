async function run() {
  try {
    const res = await fetch(`https://api.github.com/users/Suryaprakash240805/gists`);
    if (res.ok) {
      const data = await res.json();
      console.log("=== GISTS ===");
      console.log(JSON.stringify(data, null, 2));
    } else {
      console.log("No gists found or req err:", res.status);
    }
  } catch(e) {
    console.error(e);
  }
}
run();
