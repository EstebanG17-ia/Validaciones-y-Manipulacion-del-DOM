const txtUsuario =
document.getElementById("txt-usuario");

const txtPassword =
document.getElementById("txt-password");

const btnLogin =
document.getElementById("btn-login");

const loginContainer =
document.getElementById("loginContainer");

const appContainer =
document.getElementById("appContainer");

const modalError =
new bootstrap.Modal(
    document.getElementById("modalError")
);

const modalErrorBody =
document.getElementById("modalErrorBody");

const usuarioCorrecto = "Barcelona";
const passwordCorrecto = "2014";

btnLogin.addEventListener(
    "click",
    iniciarSesion
);

function iniciarSesion(){

    if(txtUsuario.value.trim() === ""){

        mostrarError(
            "El usuario está vacío."
        );

        return;
    }

    if(txtPassword.value.trim() === ""){

        mostrarError(
            "La contraseña está vacía."
        );

        return;
    }

    if(
        txtUsuario.value === usuarioCorrecto &&
        txtPassword.value === passwordCorrecto
    ){

        loginContainer.style.display =
        "none";

        appContainer.style.display =
        "block";
    }
    else{

        mostrarError(
            "Usuario o contraseña incorrectos."
        );
    }
}

function logout(){

    appContainer.style.display =
    "none";

    loginContainer.style.display =
    "block";

    txtUsuario.value = "";
    txtPassword.value = "";
}

function mostrarError(mensaje){

    modalErrorBody.textContent =
    mensaje;

    modalError.show();
}


