import React, { useState } from "react";

function Post({author,content}){

const [likes,setLikes] = useState(0);

function handleLike(){
setLikes(likes+1);
}

return(

<div>

<h3>{author}</h3>

<p>{content}</p>

<button onClick={handleLike}>
Like {likes}
</button>

</div>

)

}

export default Post;
