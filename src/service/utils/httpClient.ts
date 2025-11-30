import { Platform } from 'react-native';
import { STRINGS } from '../../constants/strings';

const getBaseURL = (): string => {
  if (__DEV__) {
    if (Platform.OS === 'android') {
      // Android emulator
      return 'http://10.0.2.2:8080';
    } else {
      // iOS simulator
      return 'http://localhost:8080';
    }
  }
  return 'http://localhost:8080';
};

const BaseURL = getBaseURL();

const headers = {
  'Content-Type': 'application/json',
};

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    let errorMessage = `HTTP error! status: ${response.status}`;
    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorData.error || errorMessage;
    } catch {
      // If response is not JSON, use status text
      errorMessage = response.statusText || errorMessage;
    }
    throw new Error(errorMessage);
  }
  return response.json();
};

export const get = async (url: string) => {
  try {
    const response = await fetch(`${BaseURL}${url}`, { headers });
    return handleResponse(response);
  } catch (error) {
    if (
      error instanceof TypeError &&
      error.message.includes(STRINGS.NETWORK_REQUEST_FAILED)
    ) {
      throw new Error(
        `${STRINGS.NETWORK_REQUEST_FAILED}. Make sure the API server is running at ${BaseURL}`,
      );
    }
    throw error;
  }
};

export const post = async (url: string, body: any) => {
  try {
    const response = await fetch(`${BaseURL}${url}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });
    return handleResponse(response);
  } catch (error) {
    if (
      error instanceof TypeError &&
      error.message.includes(STRINGS.NETWORK_REQUEST_FAILED)
    ) {
      throw new Error(
        `${STRINGS.NETWORK_REQUEST_FAILED}. Make sure the API server is running at ${BaseURL}`,
      );
    }
    throw error;
  }
};

export default {
  get,
  post,
};
