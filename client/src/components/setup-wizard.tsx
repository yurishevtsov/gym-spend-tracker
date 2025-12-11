import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { MembershipConfig, DEFAULT_CONFIG } from '@/lib/types';
import { Calendar, DollarSign, CreditCard, ArrowRight, ArrowLeft, Check, Users } from 'lucide-react';

interface SetupWizardProps {
  onComplete: (config: MembershipConfig) => void;
}

export function SetupWizard({ onComplete }: SetupWizardProps) {
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState<MembershipConfig>(DEFAULT_CONFIG);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const totalSteps = 4;

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!config.startDate) {
        newErrors.startDate = 'Please select a start date';
      }
    } else if (currentStep === 2) {
      if (!config.monthlyAmount || config.monthlyAmount <= 0) {
        newErrors.monthlyAmount = 'Please enter a valid monthly amount';
      }
    } else if (currentStep === 3) {
      if (config.hasAnnualFee) {
        if (!config.annualFeeAmount || config.annualFeeAmount <= 0) {
          newErrors.annualFeeAmount = 'Please enter a valid annual fee amount';
        }
        if (!config.annualFeeBillingDate) {
          newErrors.annualFeeBillingDate = 'Please select the annual fee billing date';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      if (step < totalSteps) {
        setStep(step + 1);
      } else {
        onComplete(config);
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setErrors({});
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-foreground mb-2" data-testid="text-setup-title">
            Membership Cost Tracker
          </h1>
          <p className="text-sm text-muted-foreground">
            Set up your billing details to start tracking
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-colors ${
                s === step
                  ? 'bg-primary text-primary-foreground'
                  : s < step
                  ? 'bg-primary/20 text-primary'
                  : 'bg-muted text-muted-foreground'
              }`}
              data-testid={`step-indicator-${s}`}
            >
              {s < step ? <Check className="h-4 w-4" /> : s}
            </div>
          ))}
        </div>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              {step === 1 && (
                <>
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  Membership Start Date
                </>
              )}
              {step === 2 && (
                <>
                  <DollarSign className="h-5 w-5 text-muted-foreground" />
                  Monthly Billing
                </>
              )}
              {step === 3 && (
                <>
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  Annual Fee
                </>
              )}
              {step === 4 && (
                <>
                  <Users className="h-5 w-5 text-muted-foreground" />
                  Session Count
                </>
              )}
            </CardTitle>
            <CardDescription>
              {step === 1 && 'When did your membership begin?'}
              {step === 2 && 'How much is your monthly subscription?'}
              {step === 3 && 'Does your membership have an annual fee?'}
              {step === 4 && 'How many sessions have you had so far? (Optional)'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {step === 1 && (
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={config.startDate}
                  onChange={(e) => setConfig({ ...config, startDate: e.target.value })}
                  className={errors.startDate ? 'border-destructive' : ''}
                  data-testid="input-start-date"
                />
                {errors.startDate && (
                  <p className="text-sm text-destructive" data-testid="error-start-date">
                    {errors.startDate}
                  </p>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-2">
                <Label htmlFor="monthlyAmount">Monthly Amount ($)</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="monthlyAmount"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={config.monthlyAmount || ''}
                    onChange={(e) => setConfig({ ...config, monthlyAmount: parseFloat(e.target.value) || 0 })}
                    className={`pl-9 ${errors.monthlyAmount ? 'border-destructive' : ''}`}
                    data-testid="input-monthly-amount"
                  />
                </div>
                {errors.monthlyAmount && (
                  <p className="text-sm text-destructive" data-testid="error-monthly-amount">
                    {errors.monthlyAmount}
                  </p>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="hasAnnualFee">Has Annual Fee</Label>
                    <p className="text-sm text-muted-foreground">
                      Toggle if there's an additional yearly charge
                    </p>
                  </div>
                  <Switch
                    id="hasAnnualFee"
                    checked={config.hasAnnualFee}
                    onCheckedChange={(checked) =>
                      setConfig({ ...config, hasAnnualFee: checked })
                    }
                    data-testid="switch-has-annual-fee"
                  />
                </div>

                {config.hasAnnualFee && (
                  <div className="space-y-4 pt-2">
                    <div className="space-y-2">
                      <Label htmlFor="annualFeeAmount">Annual Fee Amount ($)</Label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="annualFeeAmount"
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="0.00"
                          value={config.annualFeeAmount || ''}
                          onChange={(e) =>
                            setConfig({ ...config, annualFeeAmount: parseFloat(e.target.value) || 0 })
                          }
                          className={`pl-9 ${errors.annualFeeAmount ? 'border-destructive' : ''}`}
                          data-testid="input-annual-fee-amount"
                        />
                      </div>
                      {errors.annualFeeAmount && (
                        <p className="text-sm text-destructive" data-testid="error-annual-fee-amount">
                          {errors.annualFeeAmount}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="annualFeeBillingDate">Billing Date</Label>
                      <Input
                        id="annualFeeBillingDate"
                        type="date"
                        value={config.annualFeeBillingDate}
                        onChange={(e) =>
                          setConfig({ ...config, annualFeeBillingDate: e.target.value })
                        }
                        className={errors.annualFeeBillingDate ? 'border-destructive' : ''}
                        data-testid="input-annual-fee-date"
                      />
                      {errors.annualFeeBillingDate && (
                        <p className="text-sm text-destructive" data-testid="error-annual-fee-date">
                          {errors.annualFeeBillingDate}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="initialSessionCount">Sessions So Far</Label>
                  <Input
                    id="initialSessionCount"
                    type="number"
                    min="0"
                    step="1"
                    placeholder="0"
                    value={config.initialSessionCount || ''}
                    onChange={(e) =>
                      setConfig({ ...config, initialSessionCount: parseInt(e.target.value) || 0 })
                    }
                    data-testid="input-initial-session-count"
                  />
                  <p className="text-sm text-muted-foreground">
                    Enter the number of sessions you've already had. Leave at 0 if starting fresh.
                  </p>
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              {step > 1 && (
                <Button
                  variant="ghost"
                  onClick={handleBack}
                  className="flex-1"
                  data-testid="button-back"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              )}
              <Button
                onClick={handleNext}
                className={step === 1 ? 'w-full' : 'flex-1'}
                data-testid="button-next"
              >
                {step === totalSteps ? (
                  <>
                    Complete Setup
                    <Check className="h-4 w-4 ml-2" />
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
