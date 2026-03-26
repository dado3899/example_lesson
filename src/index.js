const users = [
    {
        "user": "Bob",
        "online": false
    },
    {
        "user": "Phil",
        "online": true
    },
    {
        "user": "Liang",
        "online": true
    },
    {
        "user": "Sarah",
        "online": false
    },
    {
        "user": "Ria",
        "online": true
    }
]

const userList = document.querySelector("#user-list")
// Replace below with fetch
// Display fetched data utilizing a similar format as our card
for (let i = 0; i < 5; i++) {
    const div = document.createElement("div")
    div.className = "card"
    if(users[i].online){
        const p = document.createElement("p")
        p.textContent = users[i].user
        div.append(p)
        userList.append(div)
        console.log(`${users[i].user} is online`)
    }
    else{
        console.log("Skipped")
    }
}