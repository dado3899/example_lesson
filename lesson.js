const users = [
    {
        "user": "Bob",
        "online": False
    },
    {
        "user": "Phil",
        "online": True
    },
    {
        "user": "Liang",
        "online": True
    },
    {
        "user": "Sarah",
        "online": False
    },
    {
        "user": "Ria",
        "online": True
    }
]
const userList = document.querySelector("#user-list")
for (let i = 0; i < 5; i++) {
    const p = document.createElement("p")
    if(users[i].online){
        p.textContent = users[i].user
        userList.append(p)
        console.log(`${users[i].user} is online`)
    }
    else{
        console.log("Skipped")
    }
}


fetch(URL)
.then(response => response.json())
.then(data => console.log(data))

