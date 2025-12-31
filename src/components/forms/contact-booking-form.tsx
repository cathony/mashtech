import { Calendar, Clock, Loader2Icon } from "lucide-react";
import { useState } from "react";
import { Controller, type SubmitHandler, useForm } from "react-hook-form";
import { trpcClient } from "@/integrations/tanstack-query/root-provider";
import { commonIssues, deviceTypes, type FormValuesType } from "@/types";

export default function ContactBookingForm() {
	const [loading, setLoading] = useState(false);
	const {
		reset,
		control,
		register,
		handleSubmit,
		formState: { isSubmitting },
	} = useForm<FormValuesType>({
		defaultValues: { issueType: [] },
	});

	const onSubmit: SubmitHandler<FormValuesType> = async (data) => {
		try {
			setLoading(true);
			trpcClient.sendMail.contact
				.mutate(data)
				.then(() => {
					alert("Booking Request submitted successfully!");
					reset();
				})
				.catch(() => {
					alert("Something went wrong. Please try again later.");
				});
		} catch (error) {
			console.log({ error });
		} finally {
			setLoading(false);
		}
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} method="POST" className="space-y-6">
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div>
					<label
						htmlFor="name"
						className="block text-sm font-medium text-gray-700 mb-1"
					>
						Full Name *
					</label>
					<input
						required
						type="text"
						{...register("name", { required: "Name is required" })}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
					/>
				</div>
				<div>
					<label
						htmlFor="email"
						className="block text-sm font-medium text-gray-700 mb-1"
					>
						Email Address *
					</label>
					<input
						type="email"
						required
						{...register("email", {
							required: "Email is required",
						})}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
					/>
				</div>
			</div>
			<div>
				<label
					htmlFor="phone"
					className="block text-sm font-medium text-gray-700 mb-1"
				>
					Phone Number *
				</label>
				<input
					type="tel"
					required
					{...register("phone", {
						required: "Phone number is required",
					})}
					className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
				/>
			</div>

			<div>
				<label
					htmlFor="deviceType"
					className="block text-sm font-medium text-gray-700 mb-3"
				>
					Device Type *
				</label>
				<div className="grid grid-cols-2 md:grid-cols-3 gap-3">
					{deviceTypes.map((device) => {
						const DeviceIcon = device.icon;
						return (
							<div key={device.value} className="relative">
								<input
									required
									type="radio"
									id={device.value}
									value={device.label}
									className="peer absolute opacity-0"
									{...register("deviceType", {
										required: "Device type is required",
									})}
								/>
								<label
									htmlFor={device.value}
									className="flex flex-col items-center gap-2 p-3 border-2 rounded-lg cursor-pointer transition-all peer-checked:border-blue-500 peer-checked:bg-blue-50 hover:bg-gray-50"
								>
									<DeviceIcon className="h-6 w-6 text-gray-600 peer-checked:text-blue-600" />
									<span className="text-sm">{device.label}</span>
								</label>
							</div>
						);
					})}
				</div>
			</div>
			<div>
				<label
					htmlFor="issue"
					className="block text-sm font-medium text-gray-700 mb-1"
				>
					Issue Type *
				</label>
				<Controller
					control={control}
					name="issueType"
					rules={{
						validate: (v) =>
							(Array.isArray(v) && v.length > 0) || "Select at least one issue",
					}}
					render={({ field }) => (
						<select
							multiple
							value={field.value}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							onChange={(e) => {
								const selected = Array.from(e.target.selectedOptions).map(
									(o) => o.value,
								);
								field.onChange(selected);
							}}
						>
							{commonIssues.map((issue) => (
								<option key={issue} value={issue}>
									{issue}
								</option>
							))}
						</select>
					)}
				/>
			</div>
			<div>
				<label
					htmlFor="message"
					className="block text-sm font-medium text-gray-700 mb-1"
				>
					Additional Details
				</label>
				<textarea
					{...register("details")}
					rows={4}
					className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
					placeholder="Please provide any additional details about your issue..."
				></textarea>
			</div>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div>
					<label
						htmlFor="preferredDate"
						className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2"
					>
						<Calendar size={16} />
						Preferred Date
					</label>
					<input
						type="date"
						{...register("date", {
							required: "Preferred date is required",
						})}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
					/>
				</div>
				<div>
					<label
						htmlFor="preferredTime"
						className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2"
					>
						<Clock size={16} />
						Preferred Time
					</label>
					<select
						{...register("time", {
							required: "Preferred time is required",
						})}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
					>
						<option value="">Select a time</option>
						<option value="morning">Morning (9AM - 12PM)</option>
						<option value="afternoon">Afternoon (12PM - 4PM)</option>
						<option value="evening">Evening (4PM - 7PM)</option>
					</select>
				</div>
			</div>
			<button
				type="submit"
				disabled={isSubmitting || loading}
				className="w-full py-3 flex items-center justify-center bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition-colors"
			>
				{isSubmitting ||
					(loading && <Loader2Icon className="animate-spin mr-2" />)}{" "}
				Submit Request
			</button>
		</form>
	);
}
