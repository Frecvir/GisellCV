import * as THREE from "./three.module.js";

export default function Arcade({ x, y, z }) {

    // --- MATERIALES Y TEXTURAS ---
    var loader = new THREE.TextureLoader();

    var matCuerpo = new THREE.MeshStandardMaterial({ color: 0x2b0054, roughness: 0.4, metalness: 0.1 });
    var matCian = new THREE.MeshStandardMaterial({ color: 0x00eaff, roughness: 0.4 });
    var matNeonRosa = new THREE.MeshStandardMaterial({ color: 0xff00aa, emissive: 0xff00aa });
    var matPantalla = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.2 });
    var matPalanca = new THREE.MeshStandardMaterial({ color: 0x453b3b, roughness: 0.4, metalness: 0.1 });
    var matPalanca2 = new THREE.MeshStandardMaterial({ color: 0xc30010, roughness: 0.4, metalness: 0.1 });
    var btnMat = new THREE.MeshStandardMaterial({ color: 0xffff00 });

    // --- PAREDES ---
    var Costado = new THREE.BoxGeometry(1, 18, 10);
    var texture1 = loader.load("assets/arc1.png");
    var material1 = new THREE.MeshLambertMaterial({ map: texture1, side: THREE.DoubleSide });

    var costadoIzq = new THREE.Mesh(Costado, material1);
    costadoIzq.position.set(-3.6, 9, 0);
    //scene.add(costadoIzq);

    var costadoDer = new THREE.Mesh(Costado, material1);
    costadoDer.position.set(3.6, 9, 0);
    //scene.add(costadoDer);

    // --- PANTALLA PORTADA (Luz frontal) ---
    var texture2 = loader.load("assets/acer2.png");
    var material2 = new THREE.MeshLambertMaterial({ map: texture2, side: THREE.DoubleSide });
    var GeoPantallaLuz = new THREE.PlaneGeometry(6, 6);

    var pantaleLuz = new THREE.Mesh(GeoPantallaLuz, material2);
    pantaleLuz.position.set(0, 13, 4.2);
    //scene.add(pantaleLuz);

    // --- CUERPO CENTRAL ---
    var Cuerpo = new THREE.BoxGeometry(6, 18, 9);
    var cuerpoCentral = new THREE.Mesh(Cuerpo, matCuerpo);
    cuerpoCentral.position.set(0, 9, -0.5);
    //scene.add(cuerpoCentral);

    // --- PANTALLA (Inclinada) ---
    var texture3 = loader.load("assets/arc1.png");
    var material3 = new THREE.MeshLambertMaterial({ map: texture3, side: THREE.DoubleSide });
    var Panta = new THREE.BoxGeometry(6, 6, 0.5);

    var pantalla = new THREE.Mesh(Panta, material3);
    pantalla.position.set(0, 11, 3.5);
    pantalla.rotation.x = -0.2;
    //scene.add(pantalla);

    // --- TABLERO (Mesa de control) ---
    var Table = new THREE.BoxGeometry(8, 0.5, 4);
    var tablero = new THREE.Mesh(Table, matCian);
    tablero.position.set(0, 7.5, 4);
    tablero.rotation.x = 0.3;
    //scene.add(tablero);

    // --- TECHO/TOPE ---
    var Tope = new THREE.BoxGeometry(8, 3, 11);
    var tabla = new THREE.Mesh(Tope, matCuerpo);
    tabla.position.set(0, 18, 0.5);
    //scene.add(tabla);

    // --- LETRERO SUPERIOR ---
    var textureLetrero = loader.load("assets/acerc.png");
    var materialLetrero = new THREE.MeshLambertMaterial({ map: textureLetrero, side: THREE.DoubleSide });
    var GeoLetrero = new THREE.BoxGeometry(6, 1.5, 0.2);

    var letreroLuz = new THREE.Mesh(GeoLetrero, materialLetrero);
    letreroLuz.position.set(0, 18, 6.1);
    //scene.add(letreroLuz);

    // --- TIRAS DE NEÓN ---
    var ATira = new THREE.BoxGeometry(0.2, 18, 0.2);

    // Tira vertical Izquierda
    var tiraIzq = new THREE.Mesh(ATira, matNeonRosa);
    tiraIzq.position.set(-4.1, 9, 5);
    //scene.add(tiraIzq);

    // Tira vertical Derecha
    var tiraDer = new THREE.Mesh(ATira, matNeonRosa);
    tiraDer.position.set(4.1, 9, 5);
    //scene.add(tiraDer);

    // Tira del tablero horizontal
    var TiraH = new THREE.BoxGeometry(8.2, 0.2, 0.2);
    var tiraTablero = new THREE.Mesh(TiraH, matNeonRosa);
    tiraTablero.position.set(0, 7.2, 5.8);
    tiraTablero.rotation.x = 0.3;
    //scene.add(tiraTablero);

    // --- JOYSTICK Y BOTONES ---

    // Palanca 
    var PPalo = new THREE.CylinderGeometry(0.1, 0.1, 1.5);
    var palo = new THREE.Mesh(PPalo, matPalanca);
    palo.position.set(-2, 8, 4.8);
    palo.rotation.x = 0.3;
    //scene.add(palo);

    var PBola = new THREE.SphereGeometry(0.4);
    var bola = new THREE.Mesh(PBola, matPalanca2);
    bola.position.set(-2, 8.8, 5.1);
    //scene.add(bola);

    // Botones
    var Boton = new THREE.CylinderGeometry(0.3, 0.3, 0.2);

    var btn1 = new THREE.Mesh(Boton, btnMat);
    btn1.position.set(1, 7.5, 5.3);
    btn1.rotation.x = 0.3;
    //scene.add(btn1);

    var btn2 = new THREE.Mesh(Boton, btnMat);
    btn2.position.set(2, 7.7, 4.7);
    btn2.rotation.x = 0.3;
    //scene.add(btn2);

    const arcadeGroup = new THREE.Group();

    arcadeGroup.add(
        costadoIzq, costadoDer,
        pantaleLuz, cuerpoCentral, pantalla,
        tablero, tabla, letreroLuz,
        tiraIzq, tiraDer, tiraTablero,
        palo, bola, btn1, btn2
    );

    arcadeGroup.position.set(x, y, z);

    return arcadeGroup;
}