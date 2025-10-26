'use client';

import type React from 'react';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Eye, EyeOff, Shield, Save } from 'lucide-react';
import { toast } from 'sonner';

interface PasswordForm {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

export function PasswordChangeForm() {
    const [isLoading, setIsLoading] = useState(false);
    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false,
    });

    const [passwords, setPasswords] = useState<PasswordForm>({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const handleInputChange = (field: keyof PasswordForm, value: string) => {
        setPasswords((prev) => ({ ...prev, [field]: value }));
    };

    const togglePasswordVisibility = (field: 'current' | 'new' | 'confirm') => {
        setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
    };

    const validatePasswords = () => {
        if (passwords.newPassword.length < 8) {
            toast.error('Password too short', {
                description: 'Password must be at least 8 characters long.',
            });
            return false;
        }

        if (passwords.newPassword !== passwords.confirmPassword) {
            toast.error("Passwords don't match", {
                description:
                    'New password and confirmation password must match.',
            });
            return false;
        }

        if (passwords.currentPassword === passwords.newPassword) {
            toast.error('Same password', {
                description:
                    'New password must be different from current password.',
            });
            return false;
        }

        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validatePasswords()) {
            return;
        }

        setIsLoading(true);

        try {
            // Simulate API call - replace with actual API endpoint
            await new Promise((resolve) => setTimeout(resolve, 1000));

            // Clear form after successful update
            setPasswords({
                currentPassword: '',
                newPassword: '',
                confirmPassword: '',
            });

            toast.success('Password updated', {
                description: 'Your password has been successfully changed.',
            });
        } catch (_) {
            toast.error('Error', {
                description:
                    'Failed to update password. Please check your current password and try again.',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-primary" />
                <div>
                    <h3 className="text-lg font-medium">Change Password</h3>
                    <p className="text-sm text-muted-foreground">
                        Update your password to keep your account secure
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="text-base">
                        Password Requirements
                    </CardTitle>
                    <CardDescription>
                        Your new password must meet the following criteria:
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                        <li>• At least 8 characters long</li>
                        <li>• Contains both uppercase and lowercase letters</li>
                        <li>• Contains at least one number</li>
                        <li>• Contains at least one special character</li>
                    </ul>
                </CardContent>
            </Card>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <div className="relative">
                        <Input
                            id="currentPassword"
                            type={showPasswords.current ? 'text' : 'password'}
                            value={passwords.currentPassword}
                            onChange={(e) =>
                                handleInputChange(
                                    'currentPassword',
                                    e.target.value
                                )
                            }
                            required
                        />
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => togglePasswordVisibility('current')}
                        >
                            {showPasswords.current ? (
                                <EyeOff className="h-4 w-4" />
                            ) : (
                                <Eye className="h-4 w-4" />
                            )}
                        </Button>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="newPassword">New Password</Label>
                    <div className="relative">
                        <Input
                            id="newPassword"
                            type={showPasswords.new ? 'text' : 'password'}
                            value={passwords.newPassword}
                            onChange={(e) =>
                                handleInputChange('newPassword', e.target.value)
                            }
                            required
                        />
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => togglePasswordVisibility('new')}
                        >
                            {showPasswords.new ? (
                                <EyeOff className="h-4 w-4" />
                            ) : (
                                <Eye className="h-4 w-4" />
                            )}
                        </Button>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="confirmPassword">
                        Confirm New Password
                    </Label>
                    <div className="relative">
                        <Input
                            id="confirmPassword"
                            type={showPasswords.confirm ? 'text' : 'password'}
                            value={passwords.confirmPassword}
                            onChange={(e) =>
                                handleInputChange(
                                    'confirmPassword',
                                    e.target.value
                                )
                            }
                            required
                        />
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => togglePasswordVisibility('confirm')}
                        >
                            {showPasswords.confirm ? (
                                <EyeOff className="h-4 w-4" />
                            ) : (
                                <Eye className="h-4 w-4" />
                            )}
                        </Button>
                    </div>
                </div>

                <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full md:w-auto"
                >
                    <Save className="h-4 w-4 mr-2" />
                    {isLoading ? 'Updating...' : 'Update Password'}
                </Button>
            </form>
        </div>
    );
}
