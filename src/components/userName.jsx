import { useState } from "react";
// import axios from "axios";

const BASE_URL = "";

export function UserForm() {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
	});

	function handleFormData(e) {
		e.preventDefault();
		const key = e.target.type === "radio" ? e.target.id : e.target.name;
		const val =
			e.target.type === "checkbox" ? e.target.checked : e.target.value;
		setFormData({
			...formData,
			[key]: val,
		});
	}

	return (
		<>
			<form>
				<label htmlFor="userMail">Enter Email</label> <br />
				<input
					type="email"
					name="userMail"
					id="userMail"
					onChange={handleFormData}
					value={formData.email}
				/>
				<label htmlFor="">Name</label>
				<input
					type="text"
					name="userName"
					id="userName"
					onChange={handleFormData}
					value={formData.name}
				/>
			</form>
			{console.log(formData)}
		</>
	);
}
