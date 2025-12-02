const reels = [
  {
    username: "john_doe",
    profilePicUrl: "https://i.pravatar.cc/300?img=1",
    follow: true,

    description: "metro vibes #reels",
    ismuted:true,
    like: false,
    likeCount: 128,
    commentCount: 14,
    shareCount: 5,
    videoUrl: "videos/video1.mp4"
  },
  {
    username: "travel_girl",
    profilePicUrl: "https://i.pravatar.cc/300?img=2",
    follow: false,
    description: "Exploring the mountains ⛰️✨",
    ismuted:true,
    like: true,
    likeCount: 542,
    commentCount: 76,
    shareCount: 22,
    videoUrl: "videos/video2.mp4"
  },
  {
    username: "max_editz",
    profilePicUrl: "https://i.pravatar.cc/300?img=3",
    follow: true,
    description: "Editing from zero to hero 💪🔥",
    ismuted:true,
    like: false,
    likeCount: 310,
    commentCount: 34,
    shareCount: 11,
    videoUrl: "videos/video3.mp4"
  },
  {
    username: "fitness_max",
    profilePicUrl: "https://i.pravatar.cc/300?img=4",
    follow: false,
    description: "Motivation to Life😍",
    ismuted:true,
    like: true,
    likeCount: 870,
    commentCount: 55,
    shareCount: 19,
    videoUrl: "videos/video4.mp4"
  },
  {
    username: "coderboy",
    profilePicUrl: "https://i.pravatar.cc/300?img=5",
    follow: true,
    description: "Coding + Coffee = Perfect combo ☕💻",
    ismuted:true,
    like: false,
    likeCount: 250,
    commentCount: 18,
    shareCount: 7,
    videoUrl: "videos/video5.mp4"
  }
];

let reelscontainer=document.querySelector('.reelscontainer')


function adddata(){
  let sum=``;
reels.forEach(function(elem,idx){

  sum=sum+ ` <div class="allreels">
  
      <div class="reel">
        <video autoplay loop ${elem.ismuted?`muted`:``} src="${elem.videoUrl}"></video>
         <div class="sound" id=${idx}> ${elem.ismuted?'<i class="ri-volume-mute-line"></i>':'<i class="ri-volume-up-line"></i>'}</div>
        <div class="bottom">
          <div class="profile">
            <div class="pimg">
              <img src="${elem.profilePicUrl}" alt="">
            <h5>${elem.username}</h5>
            </div>
             
             <div class="butn" id=${idx} ><button>${elem.follow?"following":"follow"}</button></div>
          </div>
         
            <div class="description">
         <p>${elem.description}</p>
            </div>

        </div>
      
        
       <div class="icons">
        
    <div class="like-btn" id=${idx} > ${elem.like?'<i class="like ri-heart-3-fill"></i>':'<i class="ri-heart-3-line"></i>'}
       <h4>${elem.likeCount}</h4> 
    </div>
      
      <div> <i class="ri-chat-3-line"></i> 
      <h4>${elem.commentCount}</h4>
      </div>
        
      <div> <i class="ri-share-forward-line"></i>
      <h4>${elem.shareCount}</h4> 
       </div>
       
      <div> <i class="ri-more-2-fill"></i> </div>
       </div>

      </div>
    </div>`
    reelscontainer.innerHTML=sum;
})
}
adddata();


// reelscontainer.addEventListener(`click`,function(dets){
  

//    if (dets.target.className==="like-btn"){
//   if (!reels[dets.target.id].like) {
//     reels[dets.target.id].like = true;
//     reels[dets.target.id].likeCount++;
//   } else {
//     reels[dets.target.id].like = false;
//     reels[dets.target.id].likeCount--;
//   }}

//     if (dets.target.className==="butn"){
//   if (!reels[dets.target.id].follow) {
//     reels[dets.target.id].follow = true;
//   } else {
//     reels[dets.target.id].follow = false;
    
//   }}

//     if (dets.target.className==="sound"){
//   if (!reels[dets.target.id].ismuted) {
//     reels[dets.target.id].ismuted = true;
//   } else {
//     reels[dets.target.id].ismuted = false;
    
//   }}

  
// adddata();
// });

  

reelscontainer.addEventListener(`click`, function (dets) {

  // LIKE
  if (dets.target.className === "like-btn" || dets.target.parentNode.className === "like-btn") {
    let id = dets.target.id || dets.target.parentNode.id;
    let box = document.querySelector(`.like-btn[id="${id}"]`);

    if (!reels[id].like) {
      reels[id].like = true;
      reels[id].likeCount++;
      box.innerHTML = `<i class="ri-heart-3-fill like"></i><h4>${reels[id].likeCount}</h4>`;
    } else {
      reels[id].like = false;
      reels[id].likeCount--;
      box.innerHTML = `<i class="ri-heart-3-line"></i><h4>${reels[id].likeCount}</h4>`;
    }
  }

  // FOLLOW
  if (dets.target.className === "butn" || dets.target.parentNode.className === "butn") {
    let id = dets.target.id || dets.target.parentNode.id;
    let btnBox = document.querySelector(`.butn[id="${id}"] button`);

    reels[id].follow = !reels[id].follow;
    btnBox.textContent = reels[id].follow ? "following" : "follow";
  }

  // SOUND / MUTE
  if (dets.target.className === "sound" || dets.target.parentNode.className === "sound") {
    let id = dets.target.id || dets.target.parentNode.id;
    let soundBox = document.querySelector(`.sound[id="${id}"]`);
    let video = document.querySelectorAll("video")[id];

    reels[id].ismuted = !reels[id].ismuted;
    video.muted = reels[id].ismuted;

    soundBox.innerHTML = reels[id].ismuted
      ? `<i class="ri-volume-mute-line"></i>`
      : `<i class="ri-volume-up-line"></i>`;
  }

});
