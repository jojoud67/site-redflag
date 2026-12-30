///const boutonValider = document.getElementById("btnValider");
//const affichageResultat = document.getElementById("resultat");//

//boutonValider.addEventListener("click",function() {
	
	//const casesCochees = document.querySelectorAll('input[type="checkbox"]:checked');
	
	//const totalPoints = casesCochees.length;
	
	//affichageResultat.textContent = totalPoints;
//}); //

const bouton = document.getElementById('btnValider');
const affichageGlobal = document.getElementById('scoreGlobal');

bouton.addEventListener('click',function() {
	const groupes = document.querySelectorAll('.groupe');
	let totalGlobal = 0;
	
	groupes.forEach(function(groupe) {
		let totalGroupe = 0
		const casesCochees = groupe.querySelectorAll('input[type="checkbox"]:checked');
		
		casesCochees.forEach(function(caseActuelle) {
			totalGroupe += Number(caseActuelle.value);
		});
		
		const affichageGroupe = groupe.querySelector('.score-groupe');
		affichageGroupe.textContent = totalGroupe;
		
		totalGlobal += totalGroupe;
	});
	
	affichageGlobal.textContent = totalGlobal;
	
	const pointsBornes = Math.max(0, Math.min(210, Number(totalGlobal) || 0));
	const pourcentage = Number(((pointsBornes / 210) * 100).toFixed(1));
	
	document.getElementById('barre').style.width = pourcentage + '%';
	document.getElementById('resultat-pct').textContent = pourcentage + '%';
});


