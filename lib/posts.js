export async function getTermsData() {
  let response = await fetch('https://api.seven23.io/api/init')
  let json = await response.json()
  return json
}
