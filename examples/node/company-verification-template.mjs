const baseUrl = process.env.QORPIQ_API_BASE_URL
const apiKey = process.env.QORPIQ_API_KEY
const apiPath = process.env.QORPIQ_API_PATH
const companyIdentifier = process.env.QORPIQ_COMPANY_IDENTIFIER || 'U72900PN2020PTC123456'

if (!baseUrl || !apiKey || !apiPath) {
	throw new Error('Set QORPIQ_API_BASE_URL, QORPIQ_API_KEY, and QORPIQ_API_PATH before running this example.')
}

const url = new URL(`${baseUrl.replace(/\/$/, '')}/${apiPath.replace(/^\//, '')}`)
url.searchParams.set('identifier', companyIdentifier)

const response = await fetch(url, {
	headers: {
		Authorization: `Bearer ${apiKey}`,
		Accept: 'application/json',
	},
})

if (!response.ok) {
	throw new Error(`Request failed with status ${response.status}`)
}

const data = await response.json()
console.log(JSON.stringify(data, null, 2))
