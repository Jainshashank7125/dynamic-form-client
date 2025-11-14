'use client';

import { useEffect } from 'react';
import { useForm, Controller, useWatch } from 'react-hook-form';
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Box,
  Typography,
  Paper,
  Alert,
} from '@mui/material';
import { FormField, FormValues } from '../types/form-schema';

interface DynamicFormProps {
  fields: FormField[];
  onSubmit: (data: FormValues) => void;
}

export default function DynamicForm({ fields, onSubmit }: DynamicFormProps) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: getDefaultValues(fields),
  });

  // Watch all form values for LocalStorage persistence
  const formValues = useWatch({ control });

  // Load from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('formData');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        reset(parsed);
      } catch (error) {
        console.error('Error loading form data from localStorage:', error);
      }
    }
  }, [reset]);

  // Save to localStorage on form value changes
  useEffect(() => {
    if (formValues && Object.keys(formValues).length > 0) {
      localStorage.setItem('formData', JSON.stringify(formValues));
    }
  }, [formValues]);

  const onFormSubmit = (data: FormValues) => {
    localStorage.setItem('formData', JSON.stringify(data));
    onSubmit(data);
  };

  const renderField = (field: FormField) => {
    const fieldName = field.name.toLowerCase().replace(/\s+/g, '_');

    switch (field.fieldType) {
      case 'TEXT':
        return (
          <Controller
            key={field.id}
            name={fieldName}
            control={control}
            rules={{
              required: field.required ? `${field.name} is required` : false,
              minLength: field.minLength
                ? {
                    value: field.minLength,
                    message: `Minimum length is ${field.minLength}`,
                  }
                : undefined,
              maxLength: field.maxLength
                ? {
                    value: field.maxLength,
                    message: `Maximum length is ${field.maxLength}`,
                  }
                : undefined,
              pattern:
                field.name.toLowerCase() === 'email'
                  ? {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    }
                  : undefined,
            }}
            render={({ field: formField }) => (
              <TextField
                {...formField}
                label={field.name}
                fullWidth
                required={field.required}
                error={!!errors[fieldName]}
                helperText={errors[fieldName]?.message as string}
                margin="normal"
                type={field.name.toLowerCase() === 'email' ? 'email' : 'text'}
              />
            )}
          />
        );

      case 'LIST':
        return (
          <Controller
            key={field.id}
            name={fieldName}
            control={control}
            rules={{
              required: field.required ? `${field.name} is required` : false,
            }}
            render={({ field: formField }) => (
              <FormControl fullWidth margin="normal" required={field.required} error={!!errors[fieldName]}>
                <InputLabel>{field.name}</InputLabel>
                <Select {...formField} label={field.name}>
                  {field.listOfValues1?.map((option, index) => (
                    <MenuItem key={index} value={String(index + 1)}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
                {errors[fieldName] && (
                  <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
                    {errors[fieldName]?.message as string}
                  </Typography>
                )}
              </FormControl>
            )}
          />
        );

      case 'RADIO':
        return (
          <Controller
            key={field.id}
            name={fieldName}
            control={control}
            rules={{
              required: field.required ? `${field.name} is required` : false,
            }}
            render={({ field: formField }) => (
              <FormControl
                component="fieldset"
                fullWidth
                margin="normal"
                required={field.required}
                error={!!errors[fieldName]}
              >
                <Typography component="legend" variant="body2" sx={{ mb: 1 }}>
                  {field.name} {field.required && '*'}
                </Typography>
                <RadioGroup {...formField} row>
                  {field.listOfValues1?.map((option, index) => (
                    <FormControlLabel
                      key={index}
                      value={String(index + 1)}
                      control={<Radio />}
                      label={option}
                    />
                  ))}
                </RadioGroup>
                {errors[fieldName] && (
                  <Typography variant="caption" color="error" sx={{ mt: 0.5 }}>
                    {errors[fieldName]?.message as string}
                  </Typography>
                )}
              </FormControl>
            )}
          />
        );

      default:
        return null;
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Dynamic Signup Form
      </Typography>
      <Alert severity="info" sx={{ mb: 3 }}>
        Form data is automatically saved to LocalStorage and will persist across page refreshes.
      </Alert>
      <form onSubmit={handleSubmit(onFormSubmit)}>
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          {fields.map((field) => renderField(field))}
        </Box>
        <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <Button
            type="button"
            variant="outlined"
            onClick={() => {
              reset(getDefaultValues(fields));
              localStorage.removeItem('formData');
            }}
          >
            Reset
          </Button>
          <Button type="submit" variant="contained" color="primary">
            Submit
          </Button>
        </Box>
      </form>
    </Paper>
  );
}

function getDefaultValues(fields: FormField[]): FormValues {
  const defaults: FormValues = {};
  fields.forEach((field) => {
    const fieldName = field.name.toLowerCase().replace(/\s+/g, '_');
    defaults[fieldName] = field.defaultValue || '';
  });
  return defaults;
}

