import { useCallback, useState } from "react";
import "./App.css";
import { Box, Button, ThemeProvider, Typography } from "@mui/material";
import theme from "./theme";
import { IGenericControls } from "./components/genforms/types/controls/controls.types";
import { GenericForm } from ".";

function App() {
  const [showForm, setShowForm] = useState(false);

  const obtenerDatosPorLlave = async (a: string, b: string, url) => {
    return await Promise.resolve([{ idconcepto: "123", denominacion: "asd" }]);
  };
  const specific = async (url) => {
    return await obtenerDatosPorLlave("nom_concepto", "idpadre", url);
  };

  const getControls = useCallback((): IGenericControls[] => {
    return [
      {
        type: "select",
        name: "idmiembrohogar",
        label: "Miembro del hogar",
        validations: {
          required: {
            message: "Este campo es obligatorio",
          },
        },
        gridValues: { xs: 12, lg: 8, md: 8, sm: 8, xl: 8 },
        onChange: (e: any) => {
          // setid(e.target.value);
        },
        options: [],
      },
      {
        type: "component",
        component: () => (
          <Typography>
            Se pregunta sí durante la semana anterior a este momento, el miembro
            del hogar ¿Realizó algún trabajo, por el cual recibió ingresos,
            salario, pago o beneficio en dinero o en especie?.
          </Typography>
        ),
        label: "",
        name: "",
        gridValues: { xs: 12, lg: 12, md: 12, sm: 12, xl: 12 },
        // hidden: (values: any) => values.idmiembrohogar == "",
      },

      {
        type: "radio",
        label: "",
        name: "idocupacion",
        radios: [
          { idconcepto: "1", denominacion: "Sí" },
          { idconcepto: "2", denominacion: "No" },
        ],
        direction: "row",
        onChange: (e: any, form: any) => {
          // Resetear campos dependientes
          form.setFieldValue("idtipotrabajando", []);
          form.setFieldValue("idtiposintrabajar", []);
          form.setFieldValue("motivo", "");
        },
        validations: {
          required: { message: "Debe seleccionar una opción" },
        },
        labelPlacement: "end",
        gridValues: { xs: 12, lg: 12, md: 12, sm: 12, xl: 12 },
      },
      {
        type: "component",
        component: () => (
          <Typography>
            Marque la que represente su ocupación principal, entendida como
            aquella a la que le dedica más tiempo.
          </Typography>
        ),
        label: "",
        name: "",
        gridValues: { xs: 12, lg: 12, md: 12, sm: 12, xl: 12 },
        hidden: (value: any) =>
          value.idmiembrohogar == "" || value.idocupacion !== "1",
      },
      {
        type: "select",
        name: "idtipotrabajando",
        label: "Trabajando",
        url: "9328",
        validations: {
          required: {
            message: "Este campo es obligatorio",
            when: {
              name: "idocupacion",
              expression: (value: any) => value?.[0] == "1",
            },
          },
        },
        gridValues: { xs: 12, lg: 12, md: 12, sm: 12, xl: 12 },
        hidden: (value: any) =>
          value.idmiembrohogar === "" || value.idocupacion !== "1",
      },
      {
        type: "component",
        component: () => (
          <Typography>
            Seleccione de la siguiente lista la opción que resuma mejor el
            motivo por el cual no realizó ningún trabajo remunerado la semana
            anterior.
          </Typography>
        ),
        label: "",
        name: "",
        gridValues: { xs: 12, lg: 12, md: 12, sm: 12, xl: 12 },
        hidden: (value: any) =>
          value.idmiembrohogar == "" || value.idocupacion !== "2",
      },
      {
        type: "select",
        name: "idtiposintrabajar",
        label: "Sin Trabajar",
        url: "9329",
        validations: {
          required: {
            message: "Este campo es obligatorio",
            when: {
              name: "idocupacion",
              expression: (value: any) => value?.[0] == "2",
            },
          },
        },
        gridValues: { xs: 12, lg: 8, md: 8, sm: 8, xl: 8 },
        hidden: (value: any) =>
          value.idmiembrohogar == "" || value.idocupacion !== "2",
      },
      {
        type: "select",
        name: "motivo",
        label: "Motivos",
        // url: "869333",
        validations: {
          required: {
            message: "Este campo es obligatorio",
            when: {
              name: "idtiposintrabajar",
              expression: (value: any) => value && value.includes("869328"),
            },
          },
        },
        options: [],
        gridValues: { xs: 12, lg: 8, md: 8, sm: 8, xl: 8 },
        hidden: (value: any) =>
          value.idmiembrohogar == "" ||
          value.idtiposintrabajar != "869328" ||
          value.idocupacion == "1",
      },

      {
        type: "multiselect",
        name: "aquiencuida",
        label: "Selecciona todas las personas que cuida",

        gridValues: { xs: 12, lg: 8, md: 8, sm: 8, xl: 8 },

        hidden: (value: any) =>
          value.idmiembrohogar == "" ||
          value.motivo != "869341" ||
          value.idtiposintrabajar != "869328" ||
          value.idocupacion == "1",
      },
    ];
  }, []);

  const handleSubmit = (values: any) => {
    console.log("Form values:", values);
    alert("Formulario enviado con éxito!");
  };

  return (
    <ThemeProvider theme={theme}>
      {/* Ejemplo de GenericForm */}
      <Box sx={{ mt: 4, p: 2 }}>
        <Button
          variant="contained"
          onClick={() => setShowForm(!showForm)}
          sx={{ mb: 2 }}
        >
          {showForm ? "Ocultar Formulario" : "Mostrar Formulario"}
        </Button>
        {showForm && (
          <GenericForm
            name="exampleForm"
            title="Formulario de Ejemplo"
            endpointPath="/api/example"
            controls={getControls()}
            submitFunction={handleSubmit}
            specificGetItems={specific}
          />
        )}
      </Box>
    </ThemeProvider>
  );
}

export default App;
