import { useState } from 'react';
import styled from 'styled-components';

const Div = styled.div`
	text-align: center;
	color: pink;
`;

function App() {
	return (
		<>
			<i className="fa fa-camera-retro"></i> fa-camera-retro
			<Div>
				456
				<br />
				<i className="fa fa-bath"></i>
			</Div>
		</>
	);
}

export default App;
