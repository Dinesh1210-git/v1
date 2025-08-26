import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Plus, Trash2, Save } from 'lucide-react';

// Schema for the detailed grant form
const detailedGrantFormSchema = z.object({
  // Founder Information
  founderCount: z.number().min(1).max(10),
  founders: z.array(z.object({
    name: z.string().min(1, "Name is required"),
    gender: z.enum(["Mr", "Mrs", "Ms"]),
    age: z.number().min(18).max(100)
  })),

  // Services & Assignment
  serviceType: z.enum(["Grant", "Equity", "Debt", "Other"]),
  otherService: z.string().optional(),
  source: z.enum(["LinkedIn", "WhatsApp", "Email", "Staff", "Website", "Referral", "Other"]),
  otherSource: z.string().optional(),
  assignedTo: z.enum(["Shiva", "Keshav", "Swetha"]),

  // Remarks
  initialRemarks: z.string().optional(),
  additionalInformation: z.string().optional(),

  // Company Details
  brandName: z.string().min(1, "Brand name is required"),
  stage: z.enum(["Idea", "Prototype", "Pilot", "Early Revenue", "Growth"]),
  website: z.string().url().optional().or(z.literal("")),
  companyType: z.enum(["Proprietor", "Partnership", "LLP", "Pvt Ltd", "Idea Stage"]),
  dateOfIncorporation: z.string().optional(),
  ceoLinkedin: z.string().url().optional().or(z.literal("")),
  companyLinkedin: z.string().url().optional().or(z.literal("")),

  // Sector & Classification
  startupSector: z.enum([
    "Technology & Digital", "Consumer & Retail", "Healthcare & Life Sciences", 
    "Manufacturing & DeepTech", "Energy & Sustainability", "Social Impact & Development", 
    "Other Emerging Areas"
  ]),
  startupSubsector: z.enum([
    "AI / ML", "FinTech / InsurTech", "HealthTech / MedTech", "EdTech", "AgriTech", 
    "CleanTech / GreenTech", "MobilityTech (EV, shared mobility, logistics tech)", 
    "SaaS / Enterprise Software", "Cybersecurity", "Blockchain / Web3", 
    "E-Commerce & Marketplaces", "FoodTech / D2C Brands", "Consumer Internet & Mobile Apps", 
    "Gaming & Esports", "MediaTech / Content & Streaming", "Fashion / Lifestyle / Beauty", 
    "Pharmaceuticals & Biotech", "Diagnostics & Devices", "Digital Health / Telemedicine", 
    "Wellness, Fitness & Mental Health", "Assisted Living / Elder Care", 
    "Advanced Materials / Nanotechnology", "Robotics & Automation", "Aerospace & Defence Tech", 
    "IoT / Industry 4.0", "3D Printing / Additive Manufacturing", "SpaceTech", 
    "Renewable Energy (Solar, Wind, Hydro)", "Waste Management & Recycling", "Water Tech", 
    "Sustainable Agriculture & Food Systems", "ClimateTech & Carbon Solutions", 
    "Rural & Inclusive Innovation", "Women-led / Diversity Startups", "Education for All", 
    "Financial Inclusion", "Nonprofit & Social Enterprises", "Smart Cities & Urban Tech", 
    "Tourism & Hospitality Tech", "PropTech / Real Estate Tech", "Supply Chain & Logistics", 
    "Creative Economy (Art, Culture, Design, AR/VR/XR)"
  ]),
  startupId: z.string().optional(),

  // Registrations & Compliance
  msmeRegistered: z.boolean().optional(),
  udyamNumber: z.string().optional(),
  dpiitRegistered: z.boolean().optional(),
  startupIdNumber: z.string().optional(),
  trademarkRegistered: z.boolean().optional(),
  womenEntrepreneur: z.boolean().optional(),

  // Address
  addressLine1: z.string().min(1, "Address is required"),
  addressLine2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  pincode: z.string().min(1, "Pincode is required"),

  // Business Details
  ideaOneLiner: z.string().min(1, "Idea one-liner is required"),
  revenueLastYear: z.number().optional(),
  currentMRR: z.enum(["0", "<1L", "1–5L", "₹5–25L", ">₹25L"]).optional(),
  employeesCount: z.enum(["1–5", "6–10", "11–25", "26–50", "51–100", ">100"]).optional(),
  incubatorAffiliationName: z.string().optional(),

  // Funding Requirements
  fundingRequirement: z.string().min(1, "Funding requirement is required"),
  useOfFunds: z.array(z.enum(["Product Development", "Marketing", "Team Expansion", "Working Capital", "Other"])),
  otherUseOfFunds: z.string().optional(),

  // Previously Raised Funds
  hasPreviouslyRaisedFunds: z.boolean().optional(),
  typeOfFundRaised: z.enum(["Grant", "Equity", "Debt"]).optional(),
  amountRaised: z.number().optional(),
  typeNameOfGrant: z.string().optional(),
  fundingSource: z.enum(["F&F", "Angel", "PE / VC"]).optional(),
  valuationDuringLastRound: z.number().optional(),
  sourceOfDebt: z.enum(["Individual", "Financial Institution"]).optional(),
});

type DetailedGrantFormData = z.infer<typeof detailedGrantFormSchema>;

interface DetailedGrantFormProps {
  leadId: string;
  companyName: string;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function DetailedGrantForm({ leadId, companyName, onSuccess, onCancel }: DetailedGrantFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const form = useForm<DetailedGrantFormData>({
    resolver: zodResolver(detailedGrantFormSchema),
    defaultValues: {
      founderCount: 1,
      founders: [{ name: "", gender: "Mr", age: 25 }],
      serviceType: "Grant",
      source: "LinkedIn",
      assignedTo: "Shiva",
      stage: "Idea",
      companyType: "Pvt Ltd",
      startupSector: "Technology & Digital",
      startupSubsector: "AI / ML",
      useOfFunds: [],
      hasPreviouslyRaisedFunds: false,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "founders",
  });

  const founderCount = form.watch("founderCount");
  const serviceType = form.watch("serviceType");
  const source = form.watch("source");
  const msmeRegistered = form.watch("msmeRegistered");
  const dpiitRegistered = form.watch("dpiitRegistered");
  const hasPreviouslyRaisedFunds = form.watch("hasPreviouslyRaisedFunds");
  const typeOfFundRaised = form.watch("typeOfFundRaised");
  const useOfFunds = form.watch("useOfFunds");

  // Load existing form data
  useEffect(() => {
    const loadFormData = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/leads/${leadId}/detailed-grant-form`);
        const data = await response.json();
        
        if (data.formData) {
          form.reset(data.formData);
        }
      } catch (error) {
        console.error('Error loading form data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadFormData();
  }, [leadId, form]);

  // Update founders array when founderCount changes
  useEffect(() => {
    const currentFounders = form.getValues("founders");
    if (founderCount > currentFounders.length) {
      // Add more founders
      for (let i = currentFounders.length; i < founderCount; i++) {
        append({ name: "", gender: "Mr", age: 25 });
      }
    } else if (founderCount < currentFounders.length) {
      // Remove founders
      for (let i = currentFounders.length; i > founderCount; i--) {
        remove(i - 1);
      }
    }
  }, [founderCount, append, remove, form]);

  const onSubmit = async (data: DetailedGrantFormData) => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/leads/${leadId}/detailed-grant-form`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast({
          title: "Success",
          description: "Detailed grant form saved successfully!",
        });
        onSuccess?.();
      } else {
        throw new Error('Failed to save form');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save detailed grant form",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleUseOfFundsChange = (value: string, checked: boolean) => {
    const currentUseOfFunds = form.getValues("useOfFunds");
    if (checked) {
      form.setValue("useOfFunds", [...currentUseOfFunds, value as any]);
    } else {
      form.setValue("useOfFunds", currentUseOfFunds.filter(item => item !== value));
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading form data...</span>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Detailed Grant Form</h1>
          <p className="text-gray-600 mt-2">Company: {companyName}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={form.handleSubmit(onSubmit)} disabled={isSaving}>
            {isSaving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
            Save Form
          </Button>
        </div>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Founder Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>Founder Information</span>
              <Badge variant="secondary">{founderCount} Founder{founderCount > 1 ? 's' : ''}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="founderCount">Number of Founders *</Label>
                <Select value={founderCount.toString()} onValueChange={(value) => form.setValue("founderCount", parseInt(value))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 10 }, (_, i) => i + 1).map(num => (
                      <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            {fields.map((field, index) => (
              <div key={field.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Founder {index + 1}</h4>
                  {founderCount > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => remove(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor={`founders.${index}.name`}>Name *</Label>
                    <Input
                      {...form.register(`founders.${index}.name`)}
                      placeholder="Enter founder name"
                    />
                    {form.formState.errors.founders?.[index]?.name && (
                      <p className="text-sm text-red-600">{form.formState.errors.founders[index]?.name?.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor={`founders.${index}.gender`}>Gender *</Label>
                    <Select
                      value={form.watch(`founders.${index}.gender`)}
                      onValueChange={(value) => form.setValue(`founders.${index}.gender`, value as "Mr" | "Mrs" | "Ms")}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Mr">Mr</SelectItem>
                        <SelectItem value="Mrs">Mrs</SelectItem>
                        <SelectItem value="Ms">Ms</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor={`founders.${index}.age`}>Age *</Label>
                    <Input
                      type="number"
                      {...form.register(`founders.${index}.age`, { valueAsNumber: true })}
                      placeholder="Enter age"
                      min="18"
                      max="100"
                    />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Services & Assignment */}
        <Card>
          <CardHeader>
            <CardTitle>Services & Assignment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="serviceType">Services Sought *</Label>
                <Select value={serviceType} onValueChange={(value) => form.setValue("serviceType", value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Grant">Grant</SelectItem>
                    <SelectItem value="Equity">Equity</SelectItem>
                    <SelectItem value="Debt">Debt</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
                {serviceType === "Other" && (
                  <Input
                    {...form.register("otherService")}
                    placeholder="Specify other service"
                    className="mt-2"
                  />
                )}
              </div>

              <div>
                <Label htmlFor="source">Source of Lead *</Label>
                <Select value={source} onValueChange={(value) => form.setValue("source", value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                    <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                    <SelectItem value="Email">Email</SelectItem>
                    <SelectItem value="Staff">Staff</SelectItem>
                    <SelectItem value="Website">Website</SelectItem>
                    <SelectItem value="Referral">Referral</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
                {source === "Other" && (
                  <Input
                    {...form.register("otherSource")}
                    placeholder="Specify other source"
                    className="mt-2"
                  />
                )}
              </div>

              <div>
                <Label htmlFor="assignedTo">Assigned To *</Label>
                <Select value={form.watch("assignedTo")} onValueChange={(value) => form.setValue("assignedTo", value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Shiva">Shiva</SelectItem>
                    <SelectItem value="Keshav">Keshav</SelectItem>
                    <SelectItem value="Swetha">Swetha</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Remarks */}
        <Card>
          <CardHeader>
            <CardTitle>Remarks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="initialRemarks">Initial Remarks</Label>
              <Textarea
                {...form.register("initialRemarks")}
                placeholder="Enter initial remarks"
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="additionalInformation">Additional Information</Label>
              <Textarea
                {...form.register("additionalInformation")}
                placeholder="Enter additional information"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Company Details */}
        <Card>
          <CardHeader>
            <CardTitle>Company Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="brandName">Brand Name *</Label>
                <Input
                  {...form.register("brandName")}
                  placeholder="Enter brand name"
                />
                {form.formState.errors.brandName && (
                  <p className="text-sm text-red-600">{form.formState.errors.brandName.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="stage">Stage *</Label>
                <Select value={form.watch("stage")} onValueChange={(value) => form.setValue("stage", value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Idea">Idea</SelectItem>
                    <SelectItem value="Prototype">Prototype</SelectItem>
                    <SelectItem value="Pilot">Pilot</SelectItem>
                    <SelectItem value="Early Revenue">Early Revenue</SelectItem>
                    <SelectItem value="Growth">Growth</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="website">Website</Label>
                <Input
                  {...form.register("website")}
                  placeholder="Enter website URL"
                  type="url"
                />
              </div>

              <div>
                <Label htmlFor="companyType">Company Type *</Label>
                <Select value={form.watch("companyType")} onValueChange={(value) => form.setValue("companyType", value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Proprietor">Proprietor</SelectItem>
                    <SelectItem value="Partnership">Partnership</SelectItem>
                    <SelectItem value="LLP">LLP</SelectItem>
                    <SelectItem value="Pvt Ltd">Pvt Ltd</SelectItem>
                    <SelectItem value="Idea Stage">Idea Stage</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="dateOfIncorporation">Date of Incorporation</Label>
                <Input
                  {...form.register("dateOfIncorporation")}
                  type="date"
                />
              </div>

              <div>
                <Label htmlFor="ceoLinkedin">CEO LinkedIn</Label>
                <Input
                  {...form.register("ceoLinkedin")}
                  placeholder="Enter CEO LinkedIn URL"
                  type="url"
                />
              </div>

              <div>
                <Label htmlFor="companyLinkedin">Company LinkedIn</Label>
                <Input
                  {...form.register("companyLinkedin")}
                  placeholder="Enter company LinkedIn URL"
                  type="url"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sector & Classification */}
        <Card>
          <CardHeader>
            <CardTitle>Sector & Classification</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="startupSector">Startup Sector *</Label>
                <Select value={form.watch("startupSector")} onValueChange={(value) => form.setValue("startupSector", value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Technology & Digital">Technology & Digital</SelectItem>
                    <SelectItem value="Consumer & Retail">Consumer & Retail</SelectItem>
                    <SelectItem value="Healthcare & Life Sciences">Healthcare & Life Sciences</SelectItem>
                    <SelectItem value="Manufacturing & DeepTech">Manufacturing & DeepTech</SelectItem>
                    <SelectItem value="Energy & Sustainability">Energy & Sustainability</SelectItem>
                    <SelectItem value="Social Impact & Development">Social Impact & Development</SelectItem>
                    <SelectItem value="Other Emerging Areas">Other Emerging Areas</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="startupSubsector">Startup Subsector *</Label>
                <Select value={form.watch("startupSubsector")} onValueChange={(value) => form.setValue("startupSubsector", value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="AI / ML">AI / ML</SelectItem>
                    <SelectItem value="FinTech / InsurTech">FinTech / InsurTech</SelectItem>
                    <SelectItem value="HealthTech / MedTech">HealthTech / MedTech</SelectItem>
                    <SelectItem value="EdTech">EdTech</SelectItem>
                    <SelectItem value="AgriTech">AgriTech</SelectItem>
                    <SelectItem value="CleanTech / GreenTech">CleanTech / GreenTech</SelectItem>
                    <SelectItem value="MobilityTech (EV, shared mobility, logistics tech)">MobilityTech (EV, shared mobility, logistics tech)</SelectItem>
                    <SelectItem value="SaaS / Enterprise Software">SaaS / Enterprise Software</SelectItem>
                    <SelectItem value="Cybersecurity">Cybersecurity</SelectItem>
                    <SelectItem value="Blockchain / Web3">Blockchain / Web3</SelectItem>
                    <SelectItem value="E-Commerce & Marketplaces">E-Commerce & Marketplaces</SelectItem>
                    <SelectItem value="FoodTech / D2C Brands">FoodTech / D2C Brands</SelectItem>
                    <SelectItem value="Consumer Internet & Mobile Apps">Consumer Internet & Mobile Apps</SelectItem>
                    <SelectItem value="Gaming & Esports">Gaming & Esports</SelectItem>
                    <SelectItem value="MediaTech / Content & Streaming">MediaTech / Content & Streaming</SelectItem>
                    <SelectItem value="Fashion / Lifestyle / Beauty">Fashion / Lifestyle / Beauty</SelectItem>
                    <SelectItem value="Pharmaceuticals & Biotech">Pharmaceuticals & Biotech</SelectItem>
                    <SelectItem value="Diagnostics & Devices">Diagnostics & Devices</SelectItem>
                    <SelectItem value="Digital Health / Telemedicine">Digital Health / Telemedicine</SelectItem>
                    <SelectItem value="Wellness, Fitness & Mental Health">Wellness, Fitness & Mental Health</SelectItem>
                    <SelectItem value="Assisted Living / Elder Care">Assisted Living / Elder Care</SelectItem>
                    <SelectItem value="Advanced Materials / Nanotechnology">Advanced Materials / Nanotechnology</SelectItem>
                    <SelectItem value="Robotics & Automation">Robotics & Automation</SelectItem>
                    <SelectItem value="Aerospace & Defence Tech">Aerospace & Defence Tech</SelectItem>
                    <SelectItem value="IoT / Industry 4.0">IoT / Industry 4.0</SelectItem>
                    <SelectItem value="3D Printing / Additive Manufacturing">3D Printing / Additive Manufacturing</SelectItem>
                    <SelectItem value="SpaceTech">SpaceTech</SelectItem>
                    <SelectItem value="Renewable Energy (Solar, Wind, Hydro)">Renewable Energy (Solar, Wind, Hydro)</SelectItem>
                    <SelectItem value="Waste Management & Recycling">Waste Management & Recycling</SelectItem>
                    <SelectItem value="Water Tech">Water Tech</SelectItem>
                    <SelectItem value="Sustainable Agriculture & Food Systems">Sustainable Agriculture & Food Systems</SelectItem>
                    <SelectItem value="ClimateTech & Carbon Solutions">ClimateTech & Carbon Solutions</SelectItem>
                    <SelectItem value="Rural & Inclusive Innovation">Rural & Inclusive Innovation</SelectItem>
                    <SelectItem value="Women-led / Diversity Startups">Women-led / Diversity Startups</SelectItem>
                    <SelectItem value="Education for All">Education for All</SelectItem>
                    <SelectItem value="Financial Inclusion">Financial Inclusion</SelectItem>
                    <SelectItem value="Nonprofit & Social Enterprises">Nonprofit & Social Enterprises</SelectItem>
                    <SelectItem value="Smart Cities & Urban Tech">Smart Cities & Urban Tech</SelectItem>
                    <SelectItem value="Tourism & Hospitality Tech">Tourism & Hospitality Tech</SelectItem>
                    <SelectItem value="PropTech / Real Estate Tech">PropTech / Real Estate Tech</SelectItem>
                    <SelectItem value="Supply Chain & Logistics">Supply Chain & Logistics</SelectItem>
                    <SelectItem value="Creative Economy (Art, Culture, Design, AR/VR/XR)">Creative Economy (Art, Culture, Design, AR/VR/XR)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="startupId">Startup ID</Label>
                <Input
                  {...form.register("startupId")}
                  placeholder="Enter startup ID"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Registrations & Compliance */}
        <Card>
          <CardHeader>
            <CardTitle>Registrations & Compliance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="msmeRegistered"
                  checked={msmeRegistered}
                  onCheckedChange={(checked) => form.setValue("msmeRegistered", checked as boolean)}
                />
                <Label htmlFor="msmeRegistered">MSME Registered</Label>
              </div>

              {msmeRegistered && (
                <div>
                  <Label htmlFor="udyamNumber">Udyam Number</Label>
                  <Input
                    {...form.register("udyamNumber")}
                    placeholder="Enter Udyam number"
                  />
                </div>
              )}

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="dpiitRegistered"
                  checked={dpiitRegistered}
                  onCheckedChange={(checked) => form.setValue("dpiitRegistered", checked as boolean)}
                />
                <Label htmlFor="dpiitRegistered">DPIIT Registered</Label>
              </div>

              {dpiitRegistered && (
                <div>
                  <Label htmlFor="startupIdNumber">Startup ID Number</Label>
                  <Input
                    {...form.register("startupIdNumber")}
                    placeholder="Enter startup ID number"
                  />
                </div>
              )}

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="trademarkRegistered"
                  checked={form.watch("trademarkRegistered")}
                  onCheckedChange={(checked) => form.setValue("trademarkRegistered", checked as boolean)}
                />
                <Label htmlFor="trademarkRegistered">Trademark Registered</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="womenEntrepreneur"
                  checked={form.watch("womenEntrepreneur")}
                  onCheckedChange={(checked) => form.setValue("womenEntrepreneur", checked as boolean)}
                />
                <Label htmlFor="womenEntrepreneur">Women Entrepreneur</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Address */}
        <Card>
          <CardHeader>
            <CardTitle>Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Label htmlFor="addressLine1">Address Line 1 *</Label>
                <Input
                  {...form.register("addressLine1")}
                  placeholder="Enter address line 1"
                />
                {form.formState.errors.addressLine1 && (
                  <p className="text-sm text-red-600">{form.formState.errors.addressLine1.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="addressLine2">Address Line 2</Label>
                <Input
                  {...form.register("addressLine2")}
                  placeholder="Enter address line 2"
                />
              </div>

              <div>
                <Label htmlFor="city">City *</Label>
                <Input
                  {...form.register("city")}
                  placeholder="Enter city"
                />
                {form.formState.errors.city && (
                  <p className="text-sm text-red-600">{form.formState.errors.city.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="state">State *</Label>
                <Input
                  {...form.register("state")}
                  placeholder="Enter state"
                />
                {form.formState.errors.state && (
                  <p className="text-sm text-red-600">{form.formState.errors.state.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="pincode">Pincode *</Label>
                <Input
                  {...form.register("pincode")}
                  placeholder="Enter pincode"
                />
                {form.formState.errors.pincode && (
                  <p className="text-sm text-red-600">{form.formState.errors.pincode.message}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Business Details */}
        <Card>
          <CardHeader>
            <CardTitle>Business Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Label htmlFor="ideaOneLiner">Idea One-liner *</Label>
                <Input
                  {...form.register("ideaOneLiner")}
                  placeholder="Enter idea one-liner"
                />
                {form.formState.errors.ideaOneLiner && (
                  <p className="text-sm text-red-600">{form.formState.errors.ideaOneLiner.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="revenueLastYear">Revenue Last Year</Label>
                <Input
                  type="number"
                  {...form.register("revenueLastYear", { valueAsNumber: true })}
                  placeholder="Enter revenue amount"
                />
              </div>

              <div>
                <Label htmlFor="currentMRR">Current MRR</Label>
                <Select value={form.watch("currentMRR")} onValueChange={(value) => form.setValue("currentMRR", value as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select MRR range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0</SelectItem>
                    <SelectItem value="<1L">&lt;1L</SelectItem>
                    <SelectItem value="1–5L">1–5L</SelectItem>
                    <SelectItem value="₹5–25L">₹5–25L</SelectItem>
                    <SelectItem value=">₹25L">&gt;₹25L</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="employeesCount">Employees Count</Label>
                <Select value={form.watch("employeesCount")} onValueChange={(value) => form.setValue("employeesCount", value as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select employee count" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1–5">1–5</SelectItem>
                    <SelectItem value="6–10">6–10</SelectItem>
                    <SelectItem value="11–25">11–25</SelectItem>
                    <SelectItem value="26–50">26–50</SelectItem>
                    <SelectItem value="51–100">51–100</SelectItem>
                    <SelectItem value=">100">&gt;100</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="incubatorAffiliationName">Incubator Affiliation Name</Label>
                <Input
                  {...form.register("incubatorAffiliationName")}
                  placeholder="Enter incubator affiliation name"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Funding Requirements */}
        <Card>
          <CardHeader>
            <CardTitle>Funding Requirements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Label htmlFor="fundingRequirement">Funding Requirement *</Label>
                <Input
                  {...form.register("fundingRequirement")}
                  placeholder="Enter funding requirement"
                />
                {form.formState.errors.fundingRequirement && (
                  <p className="text-sm text-red-600">{form.formState.errors.fundingRequirement.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <Label>Use of Funds *</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                  {["Product Development", "Marketing", "Team Expansion", "Working Capital", "Other"].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={`useOfFunds-${option}`}
                        checked={useOfFunds.includes(option as any)}
                        onCheckedChange={(checked) => handleUseOfFundsChange(option, checked as boolean)}
                      />
                      <Label htmlFor={`useOfFunds-${option}`} className="text-sm">{option}</Label>
                    </div>
                  ))}
                </div>
                {useOfFunds.includes("Other") && (
                  <Input
                    {...form.register("otherUseOfFunds")}
                    placeholder="Specify other use of funds"
                    className="mt-2"
                  />
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Previously Raised Funds */}
        <Card>
          <CardHeader>
            <CardTitle>Previously Raised Funds</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="hasPreviouslyRaisedFunds"
                checked={hasPreviouslyRaisedFunds}
                onCheckedChange={(checked) => form.setValue("hasPreviouslyRaisedFunds", checked as boolean)}
              />
              <Label htmlFor="hasPreviouslyRaisedFunds">Has Previously Raised Funds?</Label>
            </div>

            {hasPreviouslyRaisedFunds && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="typeOfFundRaised">Type of Fund Raised</Label>
                  <Select value={typeOfFundRaised} onValueChange={(value) => form.setValue("typeOfFundRaised", value as any)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select fund type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Grant">Grant</SelectItem>
                      <SelectItem value="Equity">Equity</SelectItem>
                      <SelectItem value="Debt">Debt</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="amountRaised">Amount Raised</Label>
                  <Input
                    type="number"
                    {...form.register("amountRaised", { valueAsNumber: true })}
                    placeholder="Enter amount raised"
                  />
                </div>

                {typeOfFundRaised === "Grant" && (
                  <div>
                    <Label htmlFor="typeNameOfGrant">Type / Name of Grant</Label>
                    <Input
                      {...form.register("typeNameOfGrant")}
                      placeholder="Enter grant type/name"
                    />
                  </div>
                )}

                {typeOfFundRaised === "Equity" && (
                  <>
                    <div>
                      <Label htmlFor="fundingSource">Funding Source</Label>
                      <Select value={form.watch("fundingSource")} onValueChange={(value) => form.setValue("fundingSource", value as any)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select funding source" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="F&F">F&F</SelectItem>
                          <SelectItem value="Angel">Angel</SelectItem>
                          <SelectItem value="PE / VC">PE / VC</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="valuationDuringLastRound">Valuation During Last Round</Label>
                      <Input
                        type="number"
                        {...form.register("valuationDuringLastRound", { valueAsNumber: true })}
                        placeholder="Enter valuation amount"
                      />
                    </div>
                  </>
                )}

                {typeOfFundRaised === "Debt" && (
                  <div>
                    <Label htmlFor="sourceOfDebt">Source of Debt</Label>
                    <Select value={form.watch("sourceOfDebt")} onValueChange={(value) => form.setValue("sourceOfDebt", value as any)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select debt source" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Individual">Individual</SelectItem>
                        <SelectItem value="Financial Institution">Financial Institution</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex justify-end gap-4 pt-6 border-t">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSaving}>
            {isSaving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
            Save Form
          </Button>
        </div>
      </form>
    </div>
  );
}
