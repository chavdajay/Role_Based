import React, { useState } from "react";
import {
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
} from "@mui/material";
import { useLang } from "../context/LanguageContext";

const initialThemes = [
  {
    id: 1,
    name: "Blue Theme",
    primary: "#1976d2",
    secondary: "#90caf9",
    background: "#e3f2fd",
    text: "#0d47a1",
    buttonText: "#ffffff",
    radius: 12,
    mode: "light",
  },
  {
    id: 2,
    name: "Dark Orange",
    primary: "#ff9800",
    secondary: "#ffb74d",
    background: "#121212",
    text: "#ff9800",
    buttonText: "#000000",
    radius: 12,
    mode: "dark",
  },
];

const DashboardPage = ({ applyTheme }) => {
  const { t } = useLang();
  const [themes, setThemes] = useState(initialThemes);
  const [form, setForm] = useState({
    name: "",
    primary: "",
    secondary: "",
    background: "",
    text: "",
    buttonText: "",
    radius: 10,
    mode: "light",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "radius" ? Number(value) : value });
  };

  const handleSaveTheme = () => {
    const newTheme = { id: themes.length + 1, ...form };
    setThemes([...themes, newTheme]);
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* 🟦 Theme Form */}
      <Paper sx={{ p: 2, mb: 4 }}>
        <h2>Theme Settings</h2>
        <Box
          sx={{ display: "grid", gap: 2, gridTemplateColumns: "repeat(2,1fr)" }}
        >
          <TextField label="Theme Name" name="name" onChange={handleChange} />
          <TextField
            label="Primary Color"
            name="primary"
            onChange={handleChange}
          />
          <TextField
            label="Secondary Color"
            name="secondary"
            onChange={handleChange}
          />
          <TextField
            label="Background Color"
            name="background"
            onChange={handleChange}
          />
          <TextField label="Text Color" name="text" onChange={handleChange} />
          <TextField
            label="Button Text Color"
            name="buttonText"
            onChange={handleChange}
          />
          <TextField
            type="number"
            label="Radius(px)"
            name="radius"
            onChange={handleChange}
          />
          <TextField
            label="Mode(light/dark)"
            name="mode"
            onChange={handleChange}
          />
        </Box>

        <Button variant="contained" sx={{ mt: 2 }} onClick={handleSaveTheme}>
          Save Theme
        </Button>
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Theme Name</TableCell>
              <TableCell>Primary</TableCell>
              <TableCell>Secondary</TableCell>
              <TableCell>BG</TableCell>
              <TableCell>Text</TableCell>
              <TableCell>Radius</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {themes.map((th) => (
              <TableRow key={th.id}>
                <TableCell>{th.id}</TableCell>
                <TableCell>{th.name}</TableCell>
                <TableCell>{th.primary}</TableCell>
                <TableCell>{th.secondary}</TableCell>
                <TableCell>{th.background}</TableCell>
                <TableCell>{th.text}</TableCell>
                <TableCell>{th.radius}px</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    onClick={() => applyTheme(th)}
                    sx={{
                      bgcolor: th.primary,
                      color: th.buttonText,
                      borderRadius: `${th.radius}px`,
                    }}
                  >
                    Apply
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default DashboardPage;
