export async function getUserStores(token){
    const response = await fetch('http://localhost:10645/api/stores',{
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    });
    console.log(response);
    if(!response.ok){
        throw new Error('Failed to fetch stores');
    }
    return await response.json();
}