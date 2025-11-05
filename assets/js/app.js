const cl = console.log;

const movieModelBtn = document.getElementById("movieModelBtn");
const backDrop = document.getElementById("backDrop");
const closeBtn = [...document.querySelectorAll(".closeBtn")];
const movieModel = document.getElementById("movieModel");
const formId = document.getElementById("formId");
const movieNameC = document.getElementById("movieName");
const movieImgC = document.getElementById("movieImg");
const moviedecC = document.getElementById("moviedec");
const movieRating = document.getElementById("movieRating");
const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");
const rowContainer = document.getElementById("rowContainer");

let movieArr = [];

if (localStorage.getItem("movieArr2")) {
    movieArr = JSON.parse(localStorage.getItem("movieArr2"));
}

const localStorageF = (arr) => {
    localStorage.setItem("movieArr2", JSON.stringify(arr));
}

const uuid = () =>
    String("xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx").replace(/[xy]/g, c => {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });




const onMovieModelEvent = () => {
    backDrop.classList.toggle("active");
    movieModel.classList.toggle("active");
    formId.reset();
     submitBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");
}

const badgeRating = (rating) => {
    if (rating > 4) {
        return "badge-success"
    } else if (rating > 3 && rating <= 4) {
        return "badge-warning"
    } else {
        return "badge-danger"
    }
}

const creatCol = (arr) => {
    let result = "";
    arr.forEach(movie => {
        result += `
                 <div class="col-md-3 col-sm-6 mb-4" id="${movie.movieid}">
                <div class="card movie-card text-white">
                    <div class="card-header">
                        <div class="row">
                            <div class="col-10">
                                <h2>${movie.moviename}</h2>
                            </div>
                            <div class="col-2">
                                <h4><span class="badge ${badgeRating(movie.movierating)}">${movie.movierating}</span></h4>
                            </div>
                        </div>
                    </div>
                    <div class="card-body p-0">
                        <figure>
                            <img src="${movie.movieimg}" alt="${movie.moviename}" title="${movie.moviename}">
                            <figcaption>
                                <h5>${movie.moviename}</h5>
                                <p>
                                ${movie.moviedec}
                                    </p>
                            </figcaption>
                        </figure>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm nfx-sec-btn" onclick = "onEdit(this)">Edit</button>
                         <button class="btn btn-sm nfx-pri-btn" onclick = "onRemove(this)">Remove</button>
                    </div>
                </div>
            </div>
        `
    })
    rowContainer.innerHTML = result;
}

creatCol(movieArr);


const creatNew = (obj) => {
    let DivN = document.createElement("div");

    DivN.id = obj.movieid;
    DivN.className = "col-md-3 col-sm-6 mb-4";
    DivN.innerHTML = `
                    <div class="card movie-card text-white">
                    <div class="card-header">
                        <div class="row">
                            <div class="col-10">
                                <h2>${obj.moviename}</h2>
                            </div>
                            <div class="col-2">
                                <h4><span class="badge ${badgeRating(obj.movierating)}">${obj.movierating}</span></h4>
                            </div>
                        </div>
                    </div>
                    <div class="card-body p-0">
                        <figure>
                            <img src="${obj.movieimg}" alt="${obj.moviename}" title="${obj.moviename}">
                            <figcaption>
                                <h5>${obj.moviename}</h5>
                                <p>
                                ${obj.moviedec}
                                    </p>
                            </figcaption>
                        </figure>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm nfx-sec-btn" onclick = "onEdit(this)">Edit</button>
                         <button class="btn btn-sm nfx-pri-btn" onclick = "onRemove(this)">Remove</button>
                    </div>
                </div>
    `;

    rowContainer.prepend(DivN);
}

const onRemove = (ele) => {

    Swal.fire({
        title: "Do you want to delete",
        showCancelButton: true,
        confirmButtonText: "delete",
    }).then((result) => {


        if (result.isConfirmed) {

            let REMOVE_ID = ele.closest(".col-md-3").id;

            let getIndex = movieArr.findIndex(movie => movie.movieid === REMOVE_ID);

            movieArr.splice(getIndex, 1);
            localStorageF(movieArr);
            ele.closest(".col-md-3").remove();

            Swal.fire({
                title: "todo deleted successfully",
                icon: "success",
                draggable: true,
                timer: 1500
            });
        }


    });


}

const onEdit = (ele) => {

    let EDIT_ID = ele.closest(".col-md-3").id;

    localStorage.setItem("EDIT_ID", EDIT_ID);

    onMovieModelEvent();

    let EDIT_OBJ = movieArr.find(m => m.movieid === EDIT_ID);

    movieNameC.value = EDIT_OBJ.moviename;
    movieImgC.value = EDIT_OBJ.movieimg;
    moviedecC.value = EDIT_OBJ.moviedec;
    movieRating.value = EDIT_OBJ.movierating;


    updateBtn.classList.remove("d-none");
    submitBtn.classList.add("d-none");

}


const onupdateEvent = () => {
    let UPDATE_ID = localStorage.getItem("EDIT_ID");

    let UPDATE_OBJ = {
        moviename: movieNameC.value,
        movieimg: movieImgC.value,
        moviedec: moviedecC.value,
        movierating: movieRating.value,
        movieid: UPDATE_ID
    }

    let getIndex = movieArr.findIndex(m => m.movieid === UPDATE_ID);

    movieArr[getIndex] = UPDATE_OBJ;
    onMovieModelEvent();

    localStorageF(movieArr);


    let setEditObj = document.getElementById(UPDATE_ID);

     setEditObj.innerHTML = `
                          <div class="card movie-card text-white">
                    <div class="card-header">
                        <div class="row">
                            <div class="col-10">
                                <h2>${UPDATE_OBJ.moviename}</h2>
                            </div>
                            <div class="col-2">
                                <h4><span class="badge ${badgeRating(UPDATE_OBJ.movierating)}">${UPDATE_OBJ.movierating}</span></h4>
                            </div>
                        </div>
                    </div>
                    <div class="card-body p-0">
                        <figure>
                            <img src="${UPDATE_OBJ.movieimg}" alt="${UPDATE_OBJ.moviename}" title="${UPDATE_OBJ.moviename}">
                            <figcaption>
                                <h5>${UPDATE_OBJ.moviename}</h5>
                                <p>
                                ${UPDATE_OBJ.moviedec}
                                    </p>
                            </figcaption>
                        </figure>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm nfx-sec-btn" onclick = "onEdit(this)">Edit</button>
                         <button class="btn btn-sm nfx-pri-btn" onclick = "onRemove(this)">Remove</button>
                    </div>
                </div>
     `




    // let movieName = setEditObj.querySelector("h2");
    // let movieImg = setEditObj.querySelector("img");
    // let movieDec = setEditObj.querySelector("figcaption p");
    // let movieRatingBadge = setEditObj.querySelector(".badge");

    // movieName.innerText = UPDATE_OBJ.moviename;
    // movieImg.src = UPDATE_OBJ.movieimg;
    // movieDec.innerText = UPDATE_OBJ.moviedec;
    // movieRatingBadge.innerText = UPDATE_OBJ.movierating;
    // movieRatingBadge.className = `badge ${badgeRating(UPDATE_OBJ.movierating)}`;


   

    formId.reset();

    Swal.fire({
        title: "Movie updated successfully!",
        icon: "success",
        timer: 1500,
        draggable: true
    });

}







const onsubmitEvent = (eve) => {
    eve.preventDefault();

    let OBJ = {
        moviename: movieNameC.value,
        movieimg: movieImgC.value,
        moviedec: moviedecC.value,
        movierating: movieRating.value,
        movieid: uuid()
    }

    movieArr.unshift(OBJ);
    formId.reset();
    creatNew(OBJ);
    localStorageF(movieArr);
    onMovieModelEvent();

    cl(movieArr)

    Swal.fire({
        title: "Movie added successfully!",
        icon: "success",
        timer: 1500,
    });
}




movieModelBtn.addEventListener("click", onMovieModelEvent);
closeBtn.forEach(btn => btn.addEventListener("click", onMovieModelEvent));
formId.addEventListener("submit", onsubmitEvent);
updateBtn.addEventListener("click", onupdateEvent);

