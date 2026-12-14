import { Card, Typography, Button } from "@mui/material";

const UpdateData = ({ onAddData }) => {
  return (
    <Card className="add-card" elevation={0}>
      <Typography variant="h6" component="h2">
        Update Today&apos;s Data
      </Typography>
      <Typography className="add-card-note">
        Log your intake and activity for the day.
      </Typography>
      <Button
        variant="contained"
        onClick={onAddData}
        className="add-data-button"
      >
        + Add data
      </Button>
    </Card>
  );
};

export default UpdateData;
