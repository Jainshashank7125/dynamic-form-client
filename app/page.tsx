'use client';

import { useState } from 'react';
import { Box, Container, Typography, Alert, Snackbar } from '@mui/material';
import DynamicForm from '../src/components/DynamicForm';
import { FormField, FormValues } from '../src/types/form-schema';

const formSchema = {
  data: [
    {
      id: 1,
      name: "Name",
      fieldType: "TEXT" as const,
      minLength: 1,
      maxLength: 100,
      defaultValue: "John Doe",
      required: true
    },
    {
      id: 2,
      name: "Email",
      fieldType: "TEXT" as const,
      minLength: 1,
      maxLength: 50,
      defaultValue: "hello@mail.com",
      required: true
    },
    {
      id: 6,
      name: "Gender",
      fieldType: "LIST" as const,
      defaultValue: "1",
      required: true,
      listOfValues1: [
        "Male",
        "Female",
        "Others"
      ]
    },
    {
      id: 7,
      name: "Love React?",
      fieldType: "RADIO" as const,
      defaultValue: "1",
      required: true,
      listOfValues1: [
        "Yes",
        "No"
      ]
    }
  ]
};

export default function Home() {
  const [fields] = useState<FormField[]>(formSchema.data);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const handleSubmit = (data: FormValues) => {
    console.log('Form submitted with data:', data);
    setSnackbarMessage('Form submitted successfully! Check console for data.');
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        {/* <Typography variant="h3" component="h1" gutterBottom align="center">
        Dynamic Form Client
        </Typography> */}
        <DynamicForm fields={fields} onSubmit={handleSubmit} />
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </Box>
    </Container>
  );
}
