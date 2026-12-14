import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Typography,
  Button,
  Box,
} from "@mui/material";

const EMPTY_FORM = {
  date: "",
  calorieIntake: "",
  calorieBurned: "",
  description: "",
};

const AddDataDialog = ({
  open,
  onClose,
  onSubmit,
  mode = "add",
  initialData,
}) => {
  const [formData, setFormData] = useState(() =>
    initialData
      ? {
          date: initialData.date || "",
          calorieIntake: String(initialData.calorieIntake ?? ""),
          calorieBurned: String(initialData.calorieBurned ?? ""),
          description: initialData.description || "",
        }
      : { ...EMPTY_FORM },
  );

  const handleClose = () => {
    setFormData({ ...EMPTY_FORM });
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      ...formData,
      calorieIntake: Number(formData.calorieIntake),
      calorieBurned: Number(formData.calorieBurned),
      netCalories:
        Number(formData.calorieIntake) - Number(formData.calorieBurned),
      description: formData.description.trim(),
    };

    onSubmit(data);
    onClose();

    setFormData({ ...EMPTY_FORM });
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="xs"
      slotProps={{
        paper: {
          sx: {
            borderRadius: "6px",
            backgroundColor: "#f8f8f8",
            maxWidth: "350px",
          },
        },
      }}
    >
      <DialogTitle
        sx={{
          textAlign: "center",
          fontSize: "20px",
          fontWeight: "bold",
          color: "#333",
        }}
      >
        {mode === "edit"
          ? "Let's see what you want to change!"
          : "How Much Net Calories did you take Today?"}
      </DialogTitle>

      <DialogContent>
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
          }}
        >
          {/* Date */}
          <Box>
            <Typography variant="body2" mb={0.5}>
              Date:
            </Typography>

            <TextField
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              size="small"
              fullWidth
              required
            />
          </Box>

          {/* Calorie Intake */}
          <Box>
            <Typography variant="body2" mb={0.5}>
              Calorie Intake:
            </Typography>

            <TextField
              type="number"
              name="calorieIntake"
              placeholder="Enter Today's Calorie Intake"
              value={formData.calorieIntake}
              onChange={handleChange}
              size="small"
              fullWidth
              required
              slotProps={{ htmlInput: { min: 0 } }}
            />
          </Box>

          {/* Calorie Burned */}
          <Box>
            <Typography variant="body2" mb={0.5}>
              Calorie Burned:
            </Typography>

            <TextField
              type="number"
              name="calorieBurned"
              placeholder="Enter Today's Calorie Burned"
              value={formData.calorieBurned}
              onChange={handleChange}
              size="small"
              fullWidth
              required
              slotProps={{ htmlInput: { min: 0 } }}
            />
          </Box>

          {/* Description */}
          <Box>
            <Typography variant="body2" mb={0.5}>
              Short Description:
            </Typography>

            <TextField
              type="text"
              name="description"
              placeholder="Enter a short description"
              value={formData.description}
              onChange={handleChange}
              size="small"
              fullWidth
              required
            />
          </Box>

          {/* Action Buttons */}
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                backgroundColor: "#007bff",
                textTransform: "none",
                boxShadow: "none",
              }}
            >
              Submit
            </Button>

            <Button
              type="button"
              variant="contained"
              fullWidth
              onClick={handleClose}
              sx={{
                backgroundColor: "#ff0000",
                textTransform: "none",
                boxShadow: "none",
                "&:hover": {
                  backgroundColor: "#d50000",
                },
              }}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AddDataDialog;
