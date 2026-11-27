

// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import {
        getDatabase,
        ref,
        child,
        get,
        push,
        set,
        onValue,
        serverTimestamp
  } from"https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";
  
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyA0JxOc-s2ViDTrPzC3D2XwCAKRSoAsaY0",
    authDomain: "humberdemo1-6f3bf.firebaseapp.com",
    projectId: "humberdemo1-6f3bf",
    storageBucket: "humberdemo1-6f3bf.firebasestorage.app",
    messagingSenderId: "559478193896",
    appId: "1:559478193896:web:7a9b251a79d64c6705d35d"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  const database= getDatabase ();

  const comments=ref(database, '/comments');

  console.log(comments);

  onValue(
    comments,
    (snapshot) => {
        
        let chat=document.getElementById("chat");

        chat.replaceChildren();;

        snapshot.forEach((childSnapShot) => {

          const childKey=childSnapShot.key;
          const childData=childSnapShot.val();

          console.log(childData.name);

          chat.innerHTML += `<li>${childData.name} - ${childData.comment} </li>`;

        });
    }

  );

  const add =document.getElementById("add");

  add.addEventListener("click", function(){
    
    const name =document.getElementById("name");
    const comment =document.getElementById("comment");

    const newComment =push(comments);

    set(newComment, {
      name:name.value,
      comment:comment.value,
      date: serverTimestamp()

    });
    
  });