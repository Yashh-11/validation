const handleFetch = async () => {
    try {
        const res = await fetch('http://localhost:8888/user', {
            method: 'GET'
        }
        )
        const user = await res.json();
        console.log(user);
        
    } catch (error) {
        console.log(error.message);
    }
};

handleFetch();