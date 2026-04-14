const txtNombre = document.getElementById('txtNombre');
const txtSalarioH = document.getElementById('txtSalarioH');
const txtHorasT = document.getElementById('txtHorasT');
const btnAgregar = document.getElementById('btnAgregar');
const detalleEmpleado = document.getElementById('detalleEmpleado');
const lblTotalP = document.getElementById('lblTotalP');
const lblMayor = document.getElementById('lblMayor');
const lblMenor = document.getElementById('lblMenor');

const mensaje = document.getElementById('mensaje');

let contador = 0;
let totalP = 0;

let mayorS;
let menorS;
let mayorNom = "";
let menorNom = "";

btnAgregar.addEventListener('click', agregarEmpleado);

function agregarEmpleado(){

    const nombre = txtNombre.value.trim();
    const salarioHa = txtSalarioH.value.trim();
    const horasTa = txtHorasT.value.trim();

    if(nombre === '' || salarioHa === '' || horasTa === ''){
        mensaje.textContent = "Por favor, complete todos los campos.";
        return;
    }

    const salarioH = parseFloat(salarioHa);
    const horasT = parseFloat(horasTa);

    if(isNaN(salarioH) || isNaN(horasT)){
        mensaje.textContent = "El salario y las horas deben ser numeros validos.";
        return;
    }

    mensaje.textContent = "";

    let salarioB = salarioH * horasT;
    let salarioF = salarioB;

    if(horasT > 40){
        let extras = horasT - 40;
        salarioF = (40 * salarioH) + (extras * salarioH * 2);
    }

    contador++;
    totalP += salarioF;

    if(contador === 1){
        mayorS = salarioF;
        menorS = salarioF;
        mayorNom = nombre;
        menorNom = nombre;
    } else{
        if(salarioF > mayorS){
            mayorS = salarioF;
            mayorNom = nombre;
        }

        if(salarioF < menorS){
            menorS = salarioF;
            menorNom = nombre;
        }
    }

    const fila = document.createElement('tr');

    fila.innerHTML = `
        <td>${contador}</td>
        <td>${nombre}</td>
        <td>${salarioH}</td>
        <td>${horasT}</td>
        <td>${salarioB.toFixed(2)}</td>
        <td>${salarioF.toFixed(2)}</td>
    `;

    detalleEmpleado.appendChild(fila);

    lblTotalP.textContent = totalP.toFixed(2);
    lblMayor.textContent = `${mayorNom} - ${mayorS.toFixed(2)}`;
    lblMenor.textContent = `${menorNom} - ${menorS.toFixed(2)}`;

    limpiar();
}

function limpiar(){
    txtNombre.value = "";
    txtSalarioH.value = "";
    txtHorasT.value = "";
    txtNombre.focus();
}