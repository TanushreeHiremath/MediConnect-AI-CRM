import Typography from "@mui/material/Typography";

interface SectionTitleProps {
  title: string;
}

export default function SectionTitle({
  title,
}: SectionTitleProps) {
  return (
    <Typography
      variant="h6"
      sx={{
        fontWeight: 700,
        marginBottom: 3,
      }}
    >
      {title}
    </Typography>
  );
}