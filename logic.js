function categoryButton() {
  fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    .then((res) => res.json())
    .then((data) => DisplayCategory(data.categories));
  // console.log(val)
}

// Display Category
function DisplayCategory(data) {
  const val = document.getElementById("btn-section");

  data.forEach((item) => {
    const buttonContainer = document.createElement("div");
    buttonContainer.innerHTML = `
      <button class='btn' onclick='LoadCategoryWiseVideo(${item.category_id})'> ${item.category} </button> 
    `;
    val.appendChild(buttonContainer);
  });
}

categoryButton();

// fetch and create video card
function loadVideo() {
  fetch("https://openapi.programming-hero.com/api/phero-tube/videos")
    .then((res) => res.json())
    .then((data) => CreateVideoCard(data.videos));
}

// Posted Date calculation
function TimeCalculation(num) {
  const minute = parseInt(num / 60);
  const minuteSecond = parseInt(num % 60);
  const hours = parseInt(minute / 60);
  const hoursMinute = parseInt(minute % 60);
  return `${hours} hours ${hoursMinute} Minute ${minuteSecond} Second age`;
}

// Load Category Wise Video
async function LoadCategoryWiseVideo(video_id) {
  const res = await fetch(
    `https://openapi.programming-hero.com/api/phero-tube/category/${video_id}`
  );
  const data = await res.json();
  CreateVideoCard(data.category);
}

function CreateVideoCard(video) {
  const val = document.getElementById("video-card");
  val.innerHTML = "";
  if (video.length == 0) {
    val.classList.remove("grid");
    val.classList.add('w-full')
    val.innerHTML = `
      <div class='flex flex-col mt-20'>
        <img class='w-40 mx-auto' src='assets/icon.png' />
        <p class='mx-auto'> Opps!. Sorry, There is no content here </p>
      </div>
    `;
  }
  else
  {
    val.classList.add('grid')
  }
  video.forEach((item) => {
    const div = document.createElement("div");
    div.classList = "card bg-base-100 w-55 shadow-sm mx-auto";
    div.innerHTML = `
        <figure class='relative'>
            <img class='w-full h-40 '
            src="${item.thumbnail}"
            alt="Video Thumbnail" />
            <span class='absolute right-1 bottom-1 bg-black text-white text-xs'> ${TimeCalculation(
              item.others.posted_date
            )} </span>
        </figure>
        <div class="m-1">
            <div class='flex items-center gap-1 '>
                <img class="w-7 h-7 rounded-full" src="${
                  item.authors[0].profile_picture
                }" />
                
                <div>            
                    <p class='text-sm font-bold '> ${item.title} </p>
                    
                    <div class='flex gap-1'>
                        <p class='text-xs'> ${item.authors[0].profile_name} </p>
                        ${
                          item.authors[0].verified
                            ? `<img class='w-3 h-3 mt-1 items-center' src="https://img.icons8.com/?size=100&id=98A4yZTt9abw&format=png&color=000000" />`
                            : ""
                        }
                    </div>
                </div>            
            </div>            
            <p class='text-xs ml-6 text-gray-600'>  ${
              item.others.views
            } views </p> 
        </div>
        `;
    val.appendChild(div);
    // console.log(item.others.posted_date);
  });
}

loadVideo();
