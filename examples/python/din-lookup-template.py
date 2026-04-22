import json
import os
from urllib.parse import urlencode
from urllib.request import Request, urlopen

base_url = os.environ.get('QORPIQ_API_BASE_URL')
api_key = os.environ.get('QORPIQ_API_KEY')
api_path = os.environ.get('QORPIQ_API_PATH')
din = os.environ.get('QORPIQ_DIN', '01234567')

if not base_url or not api_key or not api_path:
    raise RuntimeError('Set QORPIQ_API_BASE_URL, QORPIQ_API_KEY, and QORPIQ_API_PATH before running this example.')

query = urlencode({'identifier': din})
url = f"{base_url.rstrip('/')}/{api_path.lstrip('/')}?{query}"
request = Request(
    url,
    headers={
        'Authorization': f'Bearer {api_key}',
        'Accept': 'application/json',
    },
)

with urlopen(request) as response:
    payload = json.loads(response.read().decode('utf-8'))

print(json.dumps(payload, indent=2))
