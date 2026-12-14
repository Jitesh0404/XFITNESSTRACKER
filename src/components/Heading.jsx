import { Box, Typography } from "@mui/material";

const Heading = ({ title }) => {
  return (
    <Box component="section">
      <Typography variant="h4" component="h1">
        {title}
      </Typography>
    </Box>
  );
};

export default Heading;
