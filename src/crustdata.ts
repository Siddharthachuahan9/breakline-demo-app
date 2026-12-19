export async function enrichCompany(domain: string) {
  // Missing required x-api-version header
  const res = await fetch(`https://api.crustdata.com/screener/company?company_domain=${domain}`, {
    headers: {
      Authorization: `Bearer ${process.env.CRUSTDATA_API_KEY}`,
    },
  });
  return res.json();
}
