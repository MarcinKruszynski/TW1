function addMovie() {
            
            var movieTitle = document.getElementById("inputTitle").value;
            if (movieTitle == ""){   
                alert('Movie title cannot be empty.'); 
                return;
            }           

            var movieYear = document.getElementById("inputYear").value;
            if (movieYear == ""){   
                alert('Movie year cannot be empty.'); 
                return;
            }             

            var movieActors = document.getElementById("inputActors").value;
            if (movieActors == ""){   
                alert('Movie actors cannot be empty.'); 
                return;
            }             

            var li = document.createElement("li");
            li.innerHTML = "<input type='checkbox'> " + movieTitle + ", " + movieYear + ", " + movieActors + "</input>";

            document.getElementById("moviesList").appendChild(li);
            
            document.getElementById("inputTitle").value = "";
            document.getElementById("inputYear").value = "";
            document.getElementById("inputActors").value = "";

            alert("dodaję film " + movieTitle + " " + movieYear + " " + movieActors);
            
            console.log("dodałem film");
        }