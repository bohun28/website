function AddMovie() { 
    var movieTitle = document.getElementById("IDtitle").value;
    var movieYear = document.getElementById("IDyear").value;
    var movieActors = document.getElementById("IDactors").value;
    if (movieTitle == "") {
        alert("Movie Title cannot be empty")
        return;
    }
    if (movieYear == "") {
        alert("Movie Year cannot be empty")
        return;
    }
    if (movieActors == "") {
        alert("Movie Actors cannot be empty")
        return;
    }
    var li = document.createElement("li");
    li.innerHTML = "<input type='checkbox'> " + movieTitle + ", " + movieYear + ", " + movieActors;
    document.getElementById("movieList").appendChild(li)
    document.getElementById("IDtitle").value = "";
    document.getElementById("IDyear").value = "";
    document.getElementById("IDactors").value = "";
}  

function DeleteMovie() {
    var checkedBoxes = document.querySelectorAll("input[type='checkbox']:checked");
    for (var i = 0; i < checkedBoxes.length; i++) {
        document.getElementById("movieList").removeChild(checkedBoxes[i].parentNode)
    }
}