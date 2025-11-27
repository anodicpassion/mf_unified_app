function add_toast() {
    const toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast fixed top-6 right-6 bg-white p-4 rounded-lg shadow-xl z-50 hidden';

    // Create the inner paragraph for the message
    const toastMessage = document.createElement('p');
    toastMessage.id = 'toastMessage';
    toastMessage.className = 'text-sm font-medium';
    toast.appendChild(toastMessage);

    // Append to the body
    document.body.appendChild(toast);
    document.head.insertAdjacentHTML('beforeend', `
    <style>
      .toast.show { display: block; animation: fadeIn 0.3s ease-out; }
      .toast.success { border-left: 4px solid hsl(var(--primary)); }
      .toast.error { border-left: 4px solid hsl(var(--destructive)); }
      .otp-digit { width: 48px; height: 56px; }
    </style>
  `);
}
add_toast();

const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

function showToast(msg, type = 'success') {
    toastMessage.textContent = msg;
    toast.classList.remove('success', 'error', 'hidden');
    toast.classList.add(type, 'show');

    setTimeout(() => {
        toast.style.display = "none";
    }, 3000);
}


function check_login() {
    const sessionId = localStorage.getItem('session_id');
    const userId = localStorage.getItem('userid');
    const localData = {
        "session_id": sessionId,
        "userid": userId
    }
    if (sessionId && userId) {

        fetch(base_url + "login", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(localData),
        })
            .then(response => response.json())
            .then(data => {
                console.log('Server response:', data);
                if (data.status == true) {
                    // showToast("Logged In", "success")
                    // setTimeout((function () { window.location.href = "/home.html" }), 2000);
                }
                else {
                    window.location.href = "/login.html"
                }
            })
            .catch(error => {
                console.error('Error sending localStorage:', error);
            });

    }
    else {
        window.location.href = "/login.html"
    }
};
check_login();




