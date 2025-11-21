// This file explains the async/await syntax in JavaScript. It includes examples of asynchronous functions and how to handle promises using async/await.

const fetchData = async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data fetched successfully!");
        }, 2000);
    });
};

const displayData = async () => {
    try {
        const data = await fetchData();
        console.log(data);
    } catch (error) {
        console.error("Error fetching data:", error);
    }
};

displayData();