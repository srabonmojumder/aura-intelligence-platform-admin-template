'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { MapPin } from 'lucide-react';

interface AddTenderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: TenderFormData) => void;
}

export interface TenderFormData {
  name: string;
  clientName: string;
  clientContact: string;
  clientEmail: string;
  estimatedValue: number;
  duration: number;
  deadline: string;
  startDate: string;
  siteArea?: number;
  address?: string;
  lat?: number;
  lng?: number;
}

export function AddTenderModal({ isOpen, onClose, onSubmit }: AddTenderModalProps) {
  const [formData, setFormData] = useState<TenderFormData>({
    name: '',
    clientName: '',
    clientContact: '',
    clientEmail: '',
    estimatedValue: 0,
    duration: 12,
    deadline: '',
    startDate: '',
    siteArea: 0,
    address: '',
  });
  const [locationType, setLocationType] = useState<'address' | 'coords'>('address');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: keyof TenderFormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Site name is required';
    if (!formData.clientName.trim()) newErrors.clientName = 'Client name is required';
    if (!formData.clientContact.trim()) newErrors.clientContact = 'Contact name is required';
    if (!formData.clientEmail.trim()) {
      newErrors.clientEmail = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.clientEmail)) {
      newErrors.clientEmail = 'Invalid email format';
    }
    if (!formData.estimatedValue || formData.estimatedValue <= 0) {
      newErrors.estimatedValue = 'Contract value must be greater than 0';
    }
    if (!formData.duration || formData.duration <= 0) {
      newErrors.duration = 'Duration must be greater than 0';
    }
    if (!formData.deadline) newErrors.deadline = 'Deadline is required';
    if (!formData.startDate) newErrors.startDate = 'Start date is required';

    if (locationType === 'address' && !formData.address?.trim()) {
      newErrors.address = 'Address is required';
    }
    if (locationType === 'coords') {
      if (!formData.lat) newErrors.lat = 'Latitude is required';
      if (!formData.lng) newErrors.lng = 'Longitude is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
      handleClose();
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      clientName: '',
      clientContact: '',
      clientEmail: '',
      estimatedValue: 0,
      duration: 12,
      deadline: '',
      startDate: '',
      siteArea: 0,
      address: '',
    });
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Add New Tender"
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="info" onClick={handleSubmit}>
            Create Tender
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Site Information */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Site Information</h4>
          <div className="space-y-4">
            <Input
              label="Site Name"
              placeholder="e.g., Riverside Corporate Campus"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              error={errors.name}
              required
              fullWidth
            />

            <Tabs defaultValue={locationType} onChange={(val) => setLocationType(val as 'address' | 'coords')}>
              <TabsList>
                <TabsTrigger value="address">Address</TabsTrigger>
                <TabsTrigger value="coords">Coordinates</TabsTrigger>
              </TabsList>
              <TabsContent value="address">
                <Input
                  label="Site Address"
                  placeholder="Full site address"
                  value={formData.address || ''}
                  onChange={(e) => handleChange('address', e.target.value)}
                  error={errors.address}
                  fullWidth
                />
              </TabsContent>
              <TabsContent value="coords">
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    label="Latitude"
                    type="number"
                    step="any"
                    placeholder="51.5074"
                    value={formData.lat || ''}
                    onChange={(e) => handleChange('lat', parseFloat(e.target.value))}
                    error={errors.lat}
                    fullWidth
                  />
                  <Input
                    label="Longitude"
                    type="number"
                    step="any"
                    placeholder="-0.1278"
                    value={formData.lng || ''}
                    onChange={(e) => handleChange('lng', parseFloat(e.target.value))}
                    error={errors.lng}
                    fullWidth
                  />
                </div>
              </TabsContent>
            </Tabs>

            <Input
              label="Site Area (sqm)"
              type="number"
              placeholder="450000"
              value={formData.siteArea || ''}
              onChange={(e) => handleChange('siteArea', parseFloat(e.target.value))}
              helperText="Optional - total site area in square meters"
              fullWidth
            />
          </div>
        </div>

        {/* Client Information */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Client Information</h4>
          <div className="space-y-4">
            <Input
              label="Client Name"
              placeholder="Company or organization name"
              value={formData.clientName}
              onChange={(e) => handleChange('clientName', e.target.value)}
              error={errors.clientName}
              required
              fullWidth
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Contact Person"
                placeholder="John Smith"
                value={formData.clientContact}
                onChange={(e) => handleChange('clientContact', e.target.value)}
                error={errors.clientContact}
                required
                fullWidth
              />
              <Input
                label="Contact Email"
                type="email"
                placeholder="john@example.com"
                value={formData.clientEmail}
                onChange={(e) => handleChange('clientEmail', e.target.value)}
                error={errors.clientEmail}
                required
                fullWidth
              />
            </div>
          </div>
        </div>

        {/* Contract Details */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Contract Details</h4>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Estimated Contract Value (£)"
                type="number"
                placeholder="2500000"
                value={formData.estimatedValue || ''}
                onChange={(e) => handleChange('estimatedValue', parseFloat(e.target.value))}
                error={errors.estimatedValue}
                required
                fullWidth
              />
              <Input
                label="Duration (months)"
                type="number"
                placeholder="36"
                value={formData.duration || ''}
                onChange={(e) => handleChange('duration', parseInt(e.target.value))}
                error={errors.duration}
                required
                fullWidth
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Proposed Start Date"
                type="date"
                value={formData.startDate}
                onChange={(e) => handleChange('startDate', e.target.value)}
                error={errors.startDate}
                required
                fullWidth
              />
              <Input
                label="Tender Deadline"
                type="date"
                value={formData.deadline}
                onChange={(e) => handleChange('deadline', e.target.value)}
                error={errors.deadline}
                required
                fullWidth
              />
            </div>
          </div>
        </div>

        <Alert variant="info">
          <p className="text-sm">
            After creating the tender, you can use the <strong>Analyze Site</strong> button to generate an intelligence report using satellite data.
          </p>
        </Alert>
      </form>
    </Modal>
  );
}
