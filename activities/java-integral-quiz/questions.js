// Banco público de práctica. No contiene soluciones.
window.JAVA_QUIZ_QUESTIONS = [
  {
    "id": 1,
    "topic": "Fundamentos y métodos",
    "type": "single",
    "prompt": "¿Qué valor imprime el programa?",
    "code": "int a = 7, b = 2;\nSystem.out.println(a / b);",
    "options": [
      "3.5",
      "3",
      "4",
      "No compila"
    ]
  },
  {
    "id": 2,
    "topic": "Fundamentos y métodos",
    "type": "single",
    "prompt": "¿Qué condición permite una venta solo si la cantidad es positiva y no supera el stock?",
    "code": "int stock = 8;\nint cantidad = 5;\nif (/* completar */) { /* vender */ }",
    "options": [
      "cantidad > 0 || cantidad <= stock",
      "cantidad >= 0 && cantidad < stock",
      "cantidad > 0 && cantidad <= stock",
      "cantidad == stock"
    ]
  },
  {
    "id": 3,
    "topic": "Fundamentos y métodos",
    "type": "single",
    "prompt": "¿Qué imprime el código?",
    "code": "int total = 0;\nfor (int i = 1; i <= 4; i++) {\n    if (i % 2 == 0) total += i;\n}\nSystem.out.println(total);",
    "options": [
      "10",
      "4",
      "2",
      "6"
    ]
  },
  {
    "id": 4,
    "topic": "Fundamentos y métodos",
    "type": "multi",
    "prompt": "Selecciona todas las afirmaciones correctas sobre los ciclos.",
    "code": null,
    "options": [
      "while puede ejecutarse cero veces.",
      "do-while evalúa su condición antes de ejecutar el cuerpo por primera vez.",
      "for puede recorrer una secuencia mediante un contador.",
      "do-while ejecuta su cuerpo al menos una vez."
    ]
  },
  {
    "id": 5,
    "topic": "Fundamentos y métodos",
    "type": "single",
    "prompt": "¿Qué línea completa correctamente el método?",
    "code": "static int descuento(int precio, int rebaja) {\n    // completar\n}",
    "options": [
      "System.out.println(precio - rebaja);",
      "return precio - rebaja;",
      "return;",
      "int resultado = precio - rebaja;"
    ]
  },
  {
    "id": 6,
    "topic": "Fundamentos y métodos",
    "type": "tf",
    "prompt": "Un método declarado void puede imprimir información o modificar estado sin devolver un valor al llamador.",
    "code": null,
    "options": [
      "Verdadero",
      "Falso"
    ]
  },
  {
    "id": 7,
    "topic": "Fundamentos y métodos",
    "type": "single",
    "prompt": "El método doble pertenece a la misma clase que main. ¿Qué imprime la instrucción println?",
    "code": "// Método de la misma clase:\nstatic int doble(int n) { return n * 2; }\n// Dentro de main:\nint x = 4;\ndoble(x);\nSystem.out.println(x);",
    "options": [
      "8",
      "0",
      "4",
      "Error de compilación"
    ]
  },
  {
    "id": 8,
    "topic": "Fundamentos y métodos",
    "type": "multi",
    "prompt": "En la llamada siguiente, selecciona todas las afirmaciones correctas.",
    "code": "static int sumar(int a, int b) { return a + b; }\nint resultado = sumar(3, 5);",
    "options": [
      "a y b son parámetros.",
      "3 y 5 son argumentos.",
      "El retorno es de tipo String.",
      "resultado queda con el valor 8."
    ]
  },
  {
    "id": 9,
    "topic": "Fundamentos y métodos",
    "type": "tf",
    "prompt": "En Java, un objeto necesariamente representa algo físico y tangible.",
    "code": null,
    "options": [
      "Verdadero",
      "Falso"
    ]
  },
  {
    "id": 10,
    "topic": "Fundamentos y métodos",
    "type": "single",
    "prompt": "Después de leer una edad con nextInt(), se necesita leer un nombre en la siguiente línea. ¿Qué línea falta para consumir el salto pendiente?",
    "code": "Scanner sc = new Scanner(System.in);\nint edad = sc.nextInt();\n// completar\nString nombre = sc.nextLine();",
    "options": [
      "sc.nextLine();",
      "sc.nextInt();",
      "sc.close();",
      "sc.nextDouble();"
    ]
  },
  {
    "id": 11,
    "topic": "Clases, constructores y encapsulamiento",
    "type": "single",
    "prompt": "¿Cuál es el saldo de b después de ejecutar estas instrucciones?",
    "code": "Cuenta a = new Cuenta(100);\nCuenta b = new Cuenta(200);\na.depositar(50);\n// Cada cuenta mantiene su propio saldo de instancia.",
    "options": [
      "150",
      "250",
      "200",
      "100"
    ]
  },
  {
    "id": 12,
    "topic": "Clases, constructores y encapsulamiento",
    "type": "single",
    "prompt": "¿Qué corrección inicializa el atributo saldo con el parámetro?",
    "code": "class Cuenta {\n    private int saldo;\n    Cuenta(int saldo) {\n        saldo = saldo;\n    }\n}",
    "options": [
      "saldo = this.saldo;",
      "this.saldo = saldo;",
      "int saldo = 0;",
      "return saldo;"
    ]
  },
  {
    "id": 13,
    "topic": "Clases, constructores y encapsulamiento",
    "type": "tf",
    "prompt": "Si una clase declara únicamente un constructor que recibe parámetros, Java crea además automáticamente un constructor sin parámetros.",
    "code": null,
    "options": [
      "Verdadero",
      "Falso"
    ]
  },
  {
    "id": 14,
    "topic": "Clases, constructores y encapsulamiento",
    "type": "multi",
    "prompt": "¿Qué medidas protegen la regla de que el saldo nunca sea negativo?",
    "code": null,
    "options": [
      "Declarar saldo private.",
      "Validar el saldo inicial en el constructor.",
      "Permitir que cualquier clase asigne el saldo directamente.",
      "Rechazar retiros superiores al saldo disponible."
    ]
  },
  {
    "id": 15,
    "topic": "Clases, constructores y encapsulamiento",
    "type": "single",
    "prompt": "¿Qué sucede al compilar esta creación de objeto?",
    "code": "class Producto {\n    Producto(String nombre) { }\n}\n// En otra clase del mismo paquete:\nProducto p = new Producto();",
    "options": [
      "Se crea con nombre vacío.",
      "Se crea con nombre null.",
      "Se llama al constructor con String automáticamente.",
      "No compila porque no existe el constructor sin argumentos."
    ]
  },
  {
    "id": 16,
    "topic": "Clases, constructores y encapsulamiento",
    "type": "single",
    "prompt": "¿Cuál de estas firmas puede coexistir con Cuenta(int saldo) como sobrecarga de constructor?",
    "code": null,
    "options": [
      "Cuenta(int monto)",
      "Cuenta(String titular, int saldo)",
      "int Cuenta(int saldo)",
      "Cuenta(int saldoInicial)"
    ]
  },
  {
    "id": 17,
    "topic": "Clases, constructores y encapsulamiento",
    "type": "multi",
    "prompt": "Una Cuenta tiene un titular de tipo Persona. ¿Qué decisiones son coherentes con sus responsabilidades?",
    "code": null,
    "options": [
      "Persona conserva nombre y RUT.",
      "Cuenta controla los depósitos y retiros.",
      "Persona debe capturar todos los datos con Scanner.",
      "Cuenta puede conservar una referencia a Persona."
    ]
  },
  {
    "id": 18,
    "topic": "Clases, constructores y encapsulamiento",
    "type": "single",
    "prompt": "¿Qué línea permite consultar el saldo sin exponer directamente su atributo?",
    "code": "class Cuenta {\n    private int saldo = 10;\n    // completar\n}",
    "options": [
      "public void getSaldo() { return saldo; }",
      "public int getSaldo() { return saldo; }",
      "public int getSaldo() { saldo = 0; }",
      "private void saldo() {}"
    ]
  },
  {
    "id": 19,
    "topic": "Clases, constructores y encapsulamiento",
    "type": "tf",
    "prompt": "Encapsular consiste únicamente en declarar atributos private, aunque los setters permitan cualquier valor.",
    "code": null,
    "options": [
      "Verdadero",
      "Falso"
    ]
  },
  {
    "id": 20,
    "topic": "Clases, constructores y encapsulamiento",
    "type": "single",
    "prompt": "¿Qué representa el atributo centro de la clase Circulo?",
    "code": "class Punto { int x, y; }\nclass Circulo {\n    private Punto centro;\n    private int radio;\n}",
    "options": [
      "Una herencia de Punto.",
      "Un método estático de Punto.",
      "Una referencia a otro objeto que forma parte del modelo.",
      "Un array de coordenadas."
    ]
  },
  {
    "id": 21,
    "topic": "Herencia, abstracción y polimorfismo",
    "type": "single",
    "prompt": "¿Qué se imprime?",
    "code": "class Animal {\n    String sonido() { return \"?\"; }\n}\nclass Perro extends Animal {\n    @Override String sonido() { return \"Guau\"; }\n}\n// En main:\nAnimal a = new Perro();\nSystem.out.println(a.sonido());",
    "options": [
      "?",
      "Guau",
      "Animal",
      "No compila"
    ]
  },
  {
    "id": 22,
    "topic": "Herencia, abstracción y polimorfismo",
    "type": "multi",
    "prompt": "¿Cuáles son usos coherentes de la herencia y sobrescritura?",
    "code": null,
    "options": [
      "Modelar Perro como una especialización de Animal.",
      "Reutilizar comportamiento común de una clase base.",
      "Sobrescribir un método para adaptar el comportamiento de un subtipo.",
      "Usar extends para representar cualquier atributo de tipo objeto."
    ]
  },
  {
    "id": 23,
    "topic": "Herencia, abstracción y polimorfismo",
    "type": "single",
    "prompt": "¿Qué línea debe iniciar el constructor de Perro?",
    "code": "class Animal {\n    Animal(String nombre) { }\n}\nclass Perro extends Animal {\n    Perro(String nombre) {\n        // completar\n    }\n}",
    "options": [
      "this(nombre);",
      "super();",
      "super(nombre);",
      "Animal(nombre);"
    ]
  },
  {
    "id": 24,
    "topic": "Herencia, abstracción y polimorfismo",
    "type": "tf",
    "prompt": "Una referencia de tipo padre puede apuntar a una instancia de una subclase.",
    "code": null,
    "options": [
      "Verdadero",
      "Falso"
    ]
  },
  {
    "id": 25,
    "topic": "Herencia, abstracción y polimorfismo",
    "type": "single",
    "prompt": "¿Qué declaración permite que una clase base defina una operación sin implementar su cuerpo? ",
    "code": null,
    "options": [
      "class Figura { double area(); }",
      "abstract class Figura { abstract double area(); }",
      "class Figura { abstract double area() {} }",
      "abstract class Figura { double area(); }"
    ]
  },
  {
    "id": 26,
    "topic": "Herencia, abstracción y polimorfismo",
    "type": "single",
    "prompt": "¿Qué error tiene este fragmento?",
    "code": "abstract class Figura {\n    abstract double area();\n}\n// En main:\nFigura f = new Figura();",
    "options": [
      "Una clase abstracta no puede declarar métodos.",
      "Una variable nunca puede ser de tipo abstracto.",
      "Falta un setter de area.",
      "No se puede instanciar directamente Figura."
    ]
  },
  {
    "id": 27,
    "topic": "Herencia, abstracción y polimorfismo",
    "type": "multi",
    "prompt": "Dada la interfaz, ¿qué afirmaciones son correctas?",
    "code": "interface Imprimible {\n    void imprimir();\n}",
    "options": [
      "Una clase concreta que la implementa debe proporcionar imprimir() si no lo hereda.",
      "Una variable Imprimible puede referenciar una instancia de una clase que la implementa.",
      "Se usa extends Imprimible para que una clase concreta declare que la implementa.",
      "La interfaz expresa un contrato."
    ]
  },
  {
    "id": 28,
    "topic": "Herencia, abstracción y polimorfismo",
    "type": "single",
    "prompt": "¿Qué palabra falta para declarar que Factura cumple el contrato?",
    "code": "interface Imprimible { void imprimir(); }\nclass Factura /* completar */ Imprimible {\n    public void imprimir() { }\n}",
    "options": [
      "extends",
      "implements",
      "super",
      "abstract"
    ]
  },
  {
    "id": 29,
    "topic": "Herencia, abstracción y polimorfismo",
    "type": "tf",
    "prompt": "La sobrecarga y la sobrescritura significan lo mismo: ambas requieren que dos métodos tengan firmas diferentes.",
    "code": null,
    "options": [
      "Verdadero",
      "Falso"
    ]
  },
  {
    "id": 30,
    "topic": "Herencia, abstracción y polimorfismo",
    "type": "single",
    "prompt": "¿Qué solución evita preguntar por el tipo concreto de cada figura al calcular su área?",
    "code": "// Hay una colección List<Figura> figuras.\n// Cada subtipo implementa su propio método area().",
    "options": [
      "Agregar todos los cálculos dentro de main.",
      "Llamar a figura.area() para cada figura.",
      "Convertir todos los objetos a String.",
      "Crear un if por cada subtipo en todas las clases."
    ]
  },
  {
    "id": 31,
    "topic": "Arrays, colecciones y excepciones",
    "type": "single",
    "prompt": "¿Qué ocurre en la última línea?",
    "code": "int[] datos = {10, 20, 30};\nSystem.out.println(datos[3]);",
    "options": [
      "Imprime 30.",
      "Imprime 0.",
      "Se produce una excepción de índice fuera de rango.",
      "Se amplía el array automáticamente."
    ]
  },
  {
    "id": 32,
    "topic": "Arrays, colecciones y excepciones",
    "type": "single",
    "prompt": "¿Qué imprime este código?",
    "code": "List<String> nombres = new ArrayList<>();\nnombres.add(\"Ana\");\nnombres.add(\"Leo\");\nnombres.remove(\"Ana\");\nSystem.out.println(nombres.get(0));",
    "options": [
      "Ana",
      "Leo",
      "null",
      "Se produce una excepción"
    ]
  },
  {
    "id": 33,
    "topic": "Arrays, colecciones y excepciones",
    "type": "multi",
    "prompt": "Selecciona todas las estructuras que corresponden a cada necesidad descrita.",
    "code": null,
    "options": [
      "List para una secuencia de pedidos que admite repetidos.",
      "Set para registrar códigos únicos.",
      "Map para encontrar un producto por su código.",
      "Array para crecer automáticamente al agregar elementos."
    ]
  },
  {
    "id": 34,
    "topic": "Arrays, colecciones y excepciones",
    "type": "single",
    "prompt": "¿Qué valor imprime el fragmento?",
    "code": "Set<String> codigos = new HashSet<>();\ncodigos.add(\"A1\");\ncodigos.add(\"A1\");\ncodigos.add(\"B2\");\nSystem.out.println(codigos.size());",
    "options": [
      "3",
      "1",
      "2",
      "0"
    ]
  },
  {
    "id": 35,
    "topic": "Arrays, colecciones y excepciones",
    "type": "tf",
    "prompt": "HashSet garantiza que el recorrido respete el orden en que se agregaron los elementos.",
    "code": null,
    "options": [
      "Verdadero",
      "Falso"
    ]
  },
  {
    "id": 36,
    "topic": "Arrays, colecciones y excepciones",
    "type": "single",
    "prompt": "¿Qué imprime este fragmento?",
    "code": "Map<String, Integer> stock = new HashMap<>();\nstock.put(\"A1\", 5);\nstock.put(\"A1\", 9);\nSystem.out.println(stock.get(\"A1\"));",
    "options": [
      "5",
      "14",
      "null",
      "9"
    ]
  },
  {
    "id": 37,
    "topic": "Arrays, colecciones y excepciones",
    "type": "multi",
    "prompt": "Si dos objetos de una clase representan la misma entidad y deben considerarse iguales en HashSet, ¿qué afirmaciones son correctas?",
    "code": null,
    "options": [
      "Conviene definir equals según la identidad de dominio.",
      "Objetos iguales según equals deben tener el mismo hashCode.",
      "Basta con que ambos objetos tengan el mismo nombre de clase.",
      "Redefinir equals y hashCode de forma coherente permite detectar duplicados lógicos."
    ]
  },
  {
    "id": 38,
    "topic": "Arrays, colecciones y excepciones",
    "type": "single",
    "prompt": "¿Qué línea permite rechazar una cantidad negativa mediante una excepción?",
    "code": "void depositar(int cantidad) {\n    if (cantidad < 0) {\n        // completar\n    }\n}",
    "options": [
      "catch new IllegalArgumentException();",
      "return new IllegalArgumentException();",
      "throw new IllegalArgumentException();",
      "try IllegalArgumentException;"
    ]
  },
  {
    "id": 39,
    "topic": "Arrays, colecciones y excepciones",
    "type": "tf",
    "prompt": "Una clase de dominio puede detectar una operación inválida y lanzar una excepción para que otra capa decida cómo informar el error al usuario.",
    "code": null,
    "options": [
      "Verdadero",
      "Falso"
    ]
  },
  {
    "id": 40,
    "topic": "Arrays, colecciones y excepciones",
    "type": "single",
    "prompt": "¿Qué se imprime?",
    "code": "try {\n    int[] a = {4};\n    System.out.println(a[1]);\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.println(\"Error\");\n}\nSystem.out.println(\"Fin\");",
    "options": [
      "Error y luego Fin",
      "Solo Fin",
      "Solo Error",
      "4 y luego Fin"
    ]
  },
  {
    "id": 41,
    "topic": "JavaFX, MVC y JSON",
    "type": "single",
    "prompt": "¿Cuál es la función de Maven en un proyecto JavaFX?",
    "code": null,
    "options": [
      "Dibujar automáticamente las pantallas.",
      "Gestionar dependencias y el proceso de construcción.",
      "Reemplazar los controladores.",
      "Guardar filas de la base de datos."
    ]
  },
  {
    "id": 42,
    "topic": "JavaFX, MVC y JSON",
    "type": "single",
    "prompt": "¿Qué línea falta para mostrar la ventana, suponiendo que la escena ya está asociada?",
    "code": "@Override\npublic void start(Stage stage) {\n    stage.setScene(new Scene(new VBox(), 300, 200));\n    // completar\n}",
    "options": [
      "stage.close();",
      "stage.getScene();",
      "stage.show();",
      "stage.setTitle(null);"
    ]
  },
  {
    "id": 43,
    "topic": "JavaFX, MVC y JSON",
    "type": "multi",
    "prompt": "¿Qué elementos relacionan una vista FXML con un controlador?",
    "code": null,
    "options": [
      "fx:controller identifica la clase controladora.",
      "fx:id permite asociar un control a un campo correspondiente.",
      "@FXML permite inyectar campos privados del controlador.",
      "El archivo pom.xml recibe directamente los clics."
    ]
  },
  {
    "id": 44,
    "topic": "JavaFX, MVC y JSON",
    "type": "single",
    "prompt": "¿Qué método debe existir en el controlador para atender el evento declarado?",
    "code": "<Button text=\"Guardar\" onAction=\"#guardar\" />",
    "options": [
      "public void setText(String texto) {}",
      "@FXML private void guardar() {}",
      "public void initialize(int id) {}",
      "private void Button() {}"
    ]
  },
  {
    "id": 45,
    "topic": "JavaFX, MVC y JSON",
    "type": "tf",
    "prompt": "Una ObservableList asociada a TableView permite que la vista observe cambios en la colección, pero no persiste por sí misma los datos en disco.",
    "code": null,
    "options": [
      "Verdadero",
      "Falso"
    ]
  },
  {
    "id": 46,
    "topic": "JavaFX, MVC y JSON",
    "type": "single",
    "prompt": "¿Qué línea falta para asociar la lista de productos a la tabla?",
    "code": "ObservableList<Producto> productos = FXCollections.observableArrayList();\nTableView<Producto> tabla = new TableView<>();\n// completar",
    "options": [
      "tabla.getItems();",
      "productos.add(tabla);",
      "tabla.setItems(productos);",
      "tabla.setText(productos);"
    ]
  },
  {
    "id": 47,
    "topic": "JavaFX, MVC y JSON",
    "type": "single",
    "prompt": "En MVC, ¿dónde debe estar la regla de que un producto no puede tener precio negativo?",
    "code": null,
    "options": [
      "Únicamente en el archivo FXML.",
      "En el CSS de la vista.",
      "En el código que cambia de Scene.",
      "En el modelo o servicio de dominio, independientemente de la vista."
    ]
  },
  {
    "id": 48,
    "topic": "JavaFX, MVC y JSON",
    "type": "multi",
    "prompt": "Selecciona las acciones que ayudan a implementar persistencia JSON correctamente.",
    "code": null,
    "options": [
      "Serializar los objetos a JSON para escribirlos en un archivo.",
      "Deserializar el archivo al recuperar los datos.",
      "Separar lectura y escritura mediante un DAO o repositorio.",
      "Suponer que cerrar la ventana guarda automáticamente todo."
    ]
  },
  {
    "id": 49,
    "topic": "JavaFX, MVC y JSON",
    "type": "tf",
    "prompt": "Cambiar de una vista a otra en JavaFX implica necesariamente cerrar el proceso completo de Java.",
    "code": null,
    "options": [
      "Verdadero",
      "Falso"
    ]
  },
  {
    "id": 50,
    "topic": "JavaFX, MVC y JSON",
    "type": "single",
    "prompt": "¿Cuál de los siguientes fragmentos es JSON válido?",
    "code": null,
    "options": [
      "{nombre: \"Ana\", edad: 20}",
      "{\"nombre\": \"Ana\", \"edad\": 20}",
      "{\"nombre\" = \"Ana\"}",
      "{\"nombre\": \"Ana\",}"
    ]
  },
  {
    "id": 51,
    "topic": "JDBC, CRUD y DAO",
    "type": "single",
    "prompt": "¿Qué método completa la ejecución de una consulta SELECT?",
    "code": "PreparedStatement ps = con.prepareStatement(\"SELECT id, nombre FROM producto\");\nResultSet rs = ps./* completar */;",
    "options": [
      "executeUpdate()",
      "getConnection()",
      "executeQuery()",
      "setString()"
    ]
  },
  {
    "id": 52,
    "topic": "JDBC, CRUD y DAO",
    "type": "single",
    "prompt": "¿Qué instrucción asigna correctamente el primer parámetro de la sentencia?",
    "code": "PreparedStatement ps = con.prepareStatement(\"SELECT * FROM producto WHERE id = ?\");\nint id = 7;\n// completar",
    "options": [
      "ps.setInt(0, id);",
      "ps.setInt(1, id);",
      "ps.setString(1, \"id\");",
      "ps.executeUpdate(id);"
    ]
  },
  {
    "id": 53,
    "topic": "JDBC, CRUD y DAO",
    "type": "multi",
    "prompt": "¿Qué afirmaciones describen correctamente operaciones CRUD con SQL?",
    "code": null,
    "options": [
      "INSERT crea una fila.",
      "SELECT recupera datos.",
      "UPDATE modifica filas.",
      "DELETE crea una tabla."
    ]
  },
  {
    "id": 54,
    "topic": "JDBC, CRUD y DAO",
    "type": "single",
    "prompt": "¿Qué condición permite recorrer todas las filas devueltas por una consulta?",
    "code": "ResultSet rs = ps.executeQuery();\nwhile (/* completar */) {\n    System.out.println(rs.getString(\"nombre\"));\n}",
    "options": [
      "rs.next()",
      "rs.getString(\"nombre\")",
      "rs.close()",
      "rs != null"
    ]
  },
  {
    "id": 55,
    "topic": "JDBC, CRUD y DAO",
    "type": "tf",
    "prompt": "Los parámetros de PreparedStatement se numeran desde cero, al igual que los índices de un array.",
    "code": null,
    "options": [
      "Verdadero",
      "Falso"
    ]
  },
  {
    "id": 56,
    "topic": "JDBC, CRUD y DAO",
    "type": "single",
    "prompt": "¿Qué valor representa n tras ejecutar correctamente el UPDATE?",
    "code": "PreparedStatement ps = con.prepareStatement(\"UPDATE producto SET precio = ? WHERE id = ?\");\nps.setInt(1, 990);\nps.setInt(2, 5);\nint n = ps.executeUpdate();",
    "options": [
      "El precio nuevo.",
      "El ID del producto.",
      "La cantidad de filas afectadas que informa JDBC.",
      "La cantidad total de productos existentes."
    ]
  },
  {
    "id": 57,
    "topic": "JDBC, CRUD y DAO",
    "type": "multi",
    "prompt": "¿Qué decisiones son adecuadas al separar JavaFX de la persistencia relacional?",
    "code": null,
    "options": [
      "El controlador invoca un contrato DAO.",
      "La implementación JDBC prepara y ejecuta las sentencias.",
      "Los resultados del ResultSet pueden mapearse a objetos del modelo.",
      "El FXML debe construir directamente las conexiones a MariaDB."
    ]
  },
  {
    "id": 58,
    "topic": "JDBC, CRUD y DAO",
    "type": "single",
    "prompt": "¿Qué problema tiene esta búsqueda por nombre introducido por el usuario?",
    "code": "String sql = \"SELECT * FROM producto WHERE nombre = '\" + nombre + \"'\";\nPreparedStatement ps = con.prepareStatement(sql);",
    "options": [
      "No existe SELECT en JDBC.",
      "El nombre nunca puede ser String.",
      "Se garantiza que la consulta es segura solo por usar PreparedStatement.",
      "Se concatena la entrada al SQL en vez de enlazarla como parámetro."
    ]
  },
  {
    "id": 59,
    "topic": "JDBC, CRUD y DAO",
    "type": "tf",
    "prompt": "try-with-resources permite cerrar automáticamente recursos JDBC declarados en la cabecera del try.",
    "code": null,
    "options": [
      "Verdadero",
      "Falso"
    ]
  },
  {
    "id": 60,
    "topic": "JDBC, CRUD y DAO",
    "type": "single",
    "prompt": "¿Qué prueba demuestra que la aplicación conserva datos realmente en la base de datos?",
    "code": null,
    "options": [
      "Agregar un producto, cerrar y volver a abrir la aplicación, y comprobar que el DAO lo recupera desde la base.",
      "Comprobar que la fila aparece en una ObservableList antes de guardar.",
      "Cambiar el color del botón Guardar.",
      "Crear un objeto Producto sin llamar al DAO."
    ]
  }
];
