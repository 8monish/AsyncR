async function loadPost() {
    try{
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1"
        );
        console.log(response);
        if(!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const post = await response.json();

        console.log = await response.json();
        console.log("Post Title:", post.title);
    }
    catch (error) {
        console.error("Error fetching post:", error);
    }
}
loadPost();