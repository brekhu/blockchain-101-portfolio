async function main() {
  const cid = "Qmf412jQZiuVUtdgnB36FXFX7xg5V6KEbSJ4dpQuhkLyfD";
  const url = `https://gateway.pinata.cloud/ipfs/${cid}`;

  const response = await fetch(url);
  const text = await response.text();

  console.log("Retrieved content:", text);
}

main().catch(console.error);