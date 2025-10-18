import { useState } from "react";
import axios from "axios";

const BASE_URL = "https://www.course-api.com/axios-tutorial-post";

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

	async function handleSubmit(e) {
		e.preventDefault();
		try {
			const response = await axios.post(BASE_URL, { ...formData } );
			console.log(response);
		} catch (error) {
			console.log(error.response);
		}
	}

	return (
		<>
			<form onSubmit={handleSubmit}>
				<label htmlFor="email">Enter Email</label> <br />
				<input
					type="email"
					name="email"
					id="email"
					onChange={handleFormData}
					value={formData.userMail}
				/>
				<label htmlFor="">Name</label>
				<input
					type="text"
					name="name"
					id="name"
					onChange={handleFormData}
					value={formData.userName}
				/>
                <br />
                <input type="submit" value="Submit" />
			</form>
			{console.log(formData)}
		</>
	);
}
