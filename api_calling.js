//api calling with async await
const postsInfo = async() => {
    try{
       const result = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    //    console.log(result); -->response object(contains metadata,status codes)
       const data = await result.json();//converts into json
       console.log(data);
    }
    catch(err){
        console.log(err);
    }
}
postsInfo();