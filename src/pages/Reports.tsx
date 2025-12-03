import { useState } from "react";
import { Box, Typography, Button, Container } from "@mui/material";
import AssessmentIcon from "@mui/icons-material/Assessment";
import Menu from "../components/Menu";
import InformeColeccion from "../components/InformeColeccion";

interface ItemType {
  id?: number;
  nombre: string;
  marca: string;
  tipo: string;
  precio: number;
}

export default function Reports() {
  const [showReport, setShowReport] = useState(false);
  const [reportData, setReportData] = useState<ItemType[]>([]);

  const handleGenerateReport = async () => {
    try {
      const response = await fetch('http://localhost:3030/getItems');
      const json = await response.json();
      setReportData(json.data);
      setShowReport(true);
    } catch (error) {
      console.error("Error fetching items:", error);
    }
  };

  return (
    <>
      <Menu />
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Generación de Informes
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" paragraph>
            Sistema de informes de colección - Pablo Angel Gonzalez Zorro
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="large"
            startIcon={<AssessmentIcon />}
            onClick={handleGenerateReport}
            sx={{ mt: 2 }}
          >
            INFORME COLECCIÓN
          </Button>
        </Box>

        {showReport && <InformeColeccion data={reportData} />}
      </Container>
    </>
  );
}
