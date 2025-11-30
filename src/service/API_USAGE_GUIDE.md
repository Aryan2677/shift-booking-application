# API Usage Guide

## Server Status

✅ **The API server is running at:** `http://127.0.0.1:8080` (or `http://localhost:8080`)

## Quick Start

### Running the Server

```bash
npm install  # First time only
npm start    # Starts the server
```

The server will automatically restart when you make changes (thanks to nodemon).

---

## API Endpoints

### Base URL

```
http://localhost:8080
```

All endpoints are prefixed with `/shifts`

---

## 1. Get All Shifts

**Endpoint:** `GET /shifts`

**Description:** Returns all available shifts

**Request:**

```http
GET http://localhost:8080/shifts
```

**Response:**

```json
[
  {
    "id": "618aa0fe-b921-4037-9c5b-ca4d1dca9165",
    "booked": false,
    "area": "Helsinki",
    "startTime": 1764484200000,
    "endTime": 1764491400000
  },
  {
    "id": "e2533b32-c96e-4cb6-add5-b39bb165e321",
    "booked": true,
    "area": "Tampere",
    "startTime": 1764477000000,
    "endTime": 1764484200000
  }
]
```

---

## 2. Get Single Shift by ID

**Endpoint:** `GET /shifts/{id}`

**Description:** Returns a specific shift by its UUID

**Request:**

```http
GET http://localhost:8080/shifts/618aa0fe-b921-4037-9c5b-ca4d1dca9165
```

**Response:**

```json
{
  "id": "618aa0fe-b921-4037-9c5b-ca4d1dca9165",
  "booked": false,
  "area": "Helsinki",
  "startTime": 1764484200000,
  "endTime": 1764491400000
}
```

---

## 3. Book a Shift

**Endpoint:** `POST /shifts/{id}/book`

**Description:** Books a shift by ID

**Important Notes:**

- Already booked shifts cannot be booked
- Already started shifts cannot be booked
- Shifts with overlapping times cannot be booked

**Request:**

```http
POST http://localhost:8080/shifts/618aa0fe-b921-4037-9c5b-ca4d1dca9165/book
```

**Response:**

```json
{
  "id": "618aa0fe-b921-4037-9c5b-ca4d1dca9165",
  "booked": true,
  "area": "Helsinki",
  "startTime": 1764484200000,
  "endTime": 1764491400000
}
```

---

## 4. Cancel a Shift

**Endpoint:** `POST /shifts/{id}/cancel`

**Description:** Cancels a booked shift by ID

**Important Notes:**

- Already cancelled/non-booked shifts cannot be cancelled

**Request:**

```http
POST http://localhost:8080/shifts/618aa0fe-b921-4037-9c5b-ca4d1dca9165/cancel
```

**Response:**

```json
{
  "id": "618aa0fe-b921-4037-9c5b-ca4d1dca9165",
  "booked": false,
  "area": "Helsinki",
  "startTime": 1764484200000,
  "endTime": 1764491400000
}
```

---

## Using in Postman

### Setup

1. Open Postman
2. Create a new collection called "Shift Booking API"
3. Set base URL variable: `base_url = http://localhost:8080`

### Example Requests

#### Get All Shifts

- **Method:** GET
- **URL:** `{{base_url}}/shifts`
- **Headers:** None required

#### Get Single Shift

- **Method:** GET
- **URL:** `{{base_url}}/shifts/618aa0fe-b921-4037-9c5b-ca4d1dca9165`
- **Headers:** None required
- **Note:** Replace the ID with an actual shift ID from the GET /shifts response

#### Book a Shift

- **Method:** POST
- **URL:** `{{base_url}}/shifts/618aa0fe-b921-4037-9c5b-ca4d1dca9165/book`
- **Headers:**
  - `Content-Type: application/json`
- **Body:** None required (empty body)

#### Cancel a Shift

- **Method:** POST
- **URL:** `{{base_url}}/shifts/618aa0fe-b921-4037-9c5b-ca4d1dca9165/cancel`
- **Headers:**
  - `Content-Type: application/json`
- **Body:** None required (empty body)

---

## Using in JavaScript/React Native

### Fetch API Example

```javascript
const API_BASE_URL = 'http://localhost:8080';

// Get all shifts
async function getAllShifts() {
  try {
    const response = await fetch(`${API_BASE_URL}/shifts`);
    const shifts = await response.json();
    return shifts;
  } catch (error) {
    console.error('Error fetching shifts:', error);
    throw error;
  }
}

// Get single shift
async function getShiftById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/shifts/${id}`);
    const shift = await response.json();
    return shift;
  } catch (error) {
    console.error('Error fetching shift:', error);
    throw error;
  }
}

// Book a shift
async function bookShift(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/shifts/${id}/book`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const shift = await response.json();
    return shift;
  } catch (error) {
    console.error('Error booking shift:', error);
    throw error;
  }
}

// Cancel a shift
async function cancelShift(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/shifts/${id}/cancel`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const shift = await response.json();
    return shift;
  } catch (error) {
    console.error('Error cancelling shift:', error);
    throw error;
  }
}

// Usage example
async function example() {
  // Get all shifts
  const shifts = await getAllShifts();
  console.log('All shifts:', shifts);

  // Book the first available shift
  const firstShift = shifts.find(s => !s.booked);
  if (firstShift) {
    const booked = await bookShift(firstShift.id);
    console.log('Booked shift:', booked);
  }
}
```

### Axios Example

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all shifts
export const getAllShifts = () => api.get('/shifts');

// Get single shift
export const getShiftById = id => api.get(`/shifts/${id}`);

// Book a shift
export const bookShift = id => api.post(`/shifts/${id}/book`);

// Cancel a shift
export const cancelShift = id => api.post(`/shifts/${id}/cancel`);
```

---

## Using in Python

```python
import requests

BASE_URL = 'http://localhost:8080'

# Get all shifts
def get_all_shifts():
    response = requests.get(f'{BASE_URL}/shifts')
    return response.json()

# Get single shift
def get_shift_by_id(shift_id):
    response = requests.get(f'{BASE_URL}/shifts/{shift_id}')
    return response.json()

# Book a shift
def book_shift(shift_id):
    response = requests.post(f'{BASE_URL}/shifts/{shift_id}/book')
    return response.json()

# Cancel a shift
def cancel_shift(shift_id):
    response = requests.post(f'{BASE_URL}/shifts/{shift_id}/cancel')
    return response.json()

# Usage
if __name__ == '__main__':
    shifts = get_all_shifts()
    print(f'Found {len(shifts)} shifts')

    # Book first available shift
    available = [s for s in shifts if not s['booked']]
    if available:
        booked = book_shift(available[0]['id'])
        print(f'Booked shift: {booked}')
```

---

## Data Model

### Shift Object

```typescript
interface Shift {
  id: string; // UUID, unique identifier
  area: string; // One of: 'Helsinki', 'Tampere', 'Turku'
  booked: boolean; // true if booked, false if available
  startTime: number; // Unix epoch timestamp (milliseconds)
  endTime: number; // Unix epoch timestamp (milliseconds)
}
```

### Area Values

- `Helsinki`
- `Tampere`
- `Turku`

---

## Error Handling

The API implements validation and error handling. Common errors:

- **400 Bad Request:** Invalid shift ID format
- **404 Not Found:** Shift ID doesn't exist
- **409 Conflict:** Cannot book (already booked, started, or overlapping)
- **400 Bad Request:** Cannot cancel (not booked)

Example error response:

```json
{
  "statusCode": 409,
  "error": "Conflict",
  "message": "Shift cannot be booked"
}
```

---

## CORS

The API has CORS enabled with `origin: 'ignore'`, so it should work from any origin including:

- React Native apps
- Web browsers
- Postman
- Other services

---

## Testing Tips

1. **Get all shifts first** to see available shift IDs
2. **Filter by area** in your client code (API doesn't support filtering)
3. **Check `booked` status** before attempting to book
4. **Handle errors** - the API will return appropriate error codes
5. **Use timestamps** - `startTime` and `endTime` are Unix timestamps in milliseconds

---

## Troubleshooting

### Server not starting?

- Check if port 8080 is already in use
- Ensure Node.js version >= 9
- Run `npm install` again

### Connection refused?

- Make sure the server is running (`npm start`)
- Check the server is listening on `127.0.0.1:8080`
- For React Native, use your machine's IP address instead of `localhost`

### React Native connection issues?

- Use your computer's IP address: `http://192.168.x.x:8080` (find it with `ifconfig` or `ipconfig`)
- Or use `http://10.0.2.2:8080` for Android emulator
- Or use `http://localhost:8080` for iOS simulator
