import jwtDecode from "jwt-decode";

const BASE_URL = process.env.REACT_APP_BASE_URL || 'https://api.example.com';

class User {

    async signIn(userId, userPw) {
        try {
            const response = await fetch(`${BASE_URL}/user/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userId: userId,
                    userPw: userPw,
                }),
            });

            return await response.json();
        } catch (error) {
            console.error('Error fetching signIn:', error);
            throw error;
        }
    };

    async getUserInfo(email, token) {
        try {
            const response = await fetch(`${BASE_URL}/user/${email}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'X-AUTH-TOKEN': token,
                },
            });

            if (!response.ok) {
                // HTTP status != 200
                throw new Error(`Failed to fetch user info. Status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching user info:', error);
            throw error;
        }
    };
}

const Api = {
    User: new User(),
}

export default Api;
