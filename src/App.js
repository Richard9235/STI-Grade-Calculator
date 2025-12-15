import React, { useState } from 'react';
import './App.css';

function App() {
  const [prelim, setPrelim] = useState('');
  const [midterm, setMidterm] = useState('');
  const [prefinal, setPrefinal] = useState('');
  const [final, setFinal] = useState('');
  const [courseGrade, setCourseGrade] = useState(null);
  const [finalGrade, setFinalGrade] = useState(null);
  const [calculatedCourseName, setCalculatedCourseName] = useState('');
  const [calculatedCourseUnits, setCalculatedCourseUnits] = useState('');
  const [tempCourseGrades, setTempCourseGrades] = useState([]);
  
  const [courses, setCourses] = useState([]);
  const [inputCourseName, setInputCourseName] = useState('');
  const [inputGrade, setInputGrade] = useState('');
  const [inputUnits, setInputUnits] = useState('');
  const [GWA, setGWA] = useState(null);
  const [scholarship, setScholarship] = useState(null);

function CalculatGWA() {
  let totalWeightedGrades = 0;
  let totalUnits = 0;
  
  courses.forEach(course => {
    totalWeightedGrades += course.grade * course.units;
    totalUnits += course.units;
  });
  
  if (totalUnits > 0) {
    const calculatedGWA = totalWeightedGrades / totalUnits;
    const gwaValue = parseFloat(calculatedGWA.toFixed(2));
    setGWA(gwaValue.toFixed(2));
    
    // Check scholarship eligibility
    checkScholarshipEligibility(gwaValue, courses);
  }
}

function checkScholarshipEligibility(gwa, courseList) {
  const hasGradeBelow200 = courseList.some(course => course.grade > 2.00);
  const hasGradeBelow225 = courseList.some(course => course.grade > 2.25);
  
  if (gwa >= 1.00 && gwa <= 1.10 && !hasGradeBelow200) {
    setScholarship({
      type: "President's Honors List",
      eligible: true,
      discount: "100%",
      message: "Congratulations! You qualify for the President's Honors List with 100% tuition discount for next term!"
    });
  } else if (gwa >= 1.11 && gwa <= 1.30 && !hasGradeBelow200) {
    setScholarship({
      type: "President's Honors List",
      eligible: true,
      discount: "50%",
      message: "Congratulations! You qualify for the President's Honors List with 50% tuition discount for next term!"
    });
  } else if (gwa >= 1.31 && gwa <= 1.50 && !hasGradeBelow200) {
    setScholarship({
      type: "President's Honors List",
      eligible: true,
      discount: "25%",
      message: "Congratulations! You qualify for the President's Honors List with 25% tuition discount for next term!"
    });
  } else if (gwa <= 1.50 && !hasGradeBelow225) {
    setScholarship({
      type: "Dean's Honor List",
      eligible: true,
      discount: "N/A",
      message: "Congratulations! You qualify for the Dean's Honor List and will receive a Certificate of Recognition!"
    });
  } else {
    setScholarship({
      type: "Not Eligible",
      eligible: false,
      discount: "N/A",
      message: hasGradeBelow200 ? 
        "Not eligible for scholarships. You have grades below 2.00. Keep up your hard work!" :
        "Not eligible for scholarships at this GWA level. Keep striving for excellence!"
    });
  }
}

function addCourse() {
  const grade = parseFloat(inputGrade);
  const units = parseFloat(inputUnits);
  
  if (!isNaN(grade) && !isNaN(units) && inputCourseName.trim() !== '') {
    setCourses([...courses, { name: inputCourseName, grade, units }]);
    setInputCourseName('');
    setInputGrade('');
    setInputUnits('');
  }
}

function clearCourses() {
  setCourses([]);
  setGWA(null);
  setScholarship(null);
}

function CalculateCourseGrade() {
  const Prelim = parseFloat(prelim);
  const Midterm = parseFloat(midterm);
  const Prefinal = parseFloat(prefinal);
  const Final = parseFloat(final);

  const finalGrade = (Prelim * 0.2) + (Midterm * 0.2) + (Prefinal * 0.2) + (Final * 0.4);
  var CourseGrade = 0;
  if (finalGrade >= 97.50 && finalGrade <= 100) {
     CourseGrade = 1.00;
    } else if (finalGrade >= 94.50 && finalGrade <= 97.49) {
      CourseGrade = 1.25;
    } else if (finalGrade >= 91.50 && finalGrade <= 94.49) {
      CourseGrade = 1.50;
    } else if (finalGrade >= 86.50 && finalGrade <= 91.49) {
      CourseGrade = 1.75;
    } else if (finalGrade >= 81.50 && finalGrade <= 86.49) {
      CourseGrade = 2.00;
    } else if (finalGrade >= 76.00 && finalGrade <= 81.49) {
      CourseGrade = 2.25;
    } else if (finalGrade >= 70.50 && finalGrade <= 75.99) {
      CourseGrade = 2.50;
    } else if (finalGrade >= 65.00 && finalGrade <= 70.49) {
      CourseGrade = 2.75;
    } else if (finalGrade >= 59.50 && finalGrade <= 64.99) {
      CourseGrade = 3.00;
    } else if (finalGrade <= 59.49) {
      CourseGrade = 5.00;
    }
    
    setFinalGrade(finalGrade.toFixed(2));
    setCourseGrade(CourseGrade.toFixed(2));
}

function saveCourseGrade() {
  if (courseGrade !== null && calculatedCourseName.trim() !== '' && calculatedCourseUnits.trim() !== '') {
    const grade = parseFloat(courseGrade);
    const units = parseFloat(calculatedCourseUnits);
    
    if (!isNaN(grade) && !isNaN(units)) {
      setTempCourseGrades([...tempCourseGrades, { name: calculatedCourseName, grade, units }]);
      setCalculatedCourseName('');
      setCalculatedCourseUnits('');
      setPrelim('');
      setMidterm('');
      setPrefinal('');
      setFinal('');
      setCourseGrade(null);
      setFinalGrade(null);
    }
  }
}

function clearTempCourseGrades() {
  setTempCourseGrades([]);
}

function clearCourseGradeInputs() {
  setPrelim('');
  setMidterm('');
  setPrefinal('');
  setFinal('');
  setCourseGrade(null);
  setFinalGrade(null);
  setCalculatedCourseName('');
  setCalculatedCourseUnits('');
}

  return (
    <div className="App">
      <div className="container">
        <h1 className="title">🎓 STI Grade Calculator</h1>
        
        <div className="calculator-section">
          <h2 className="section-title">Course Grade Calculator</h2>
          <div className="input-group">
            <input 
              className="input-field"
              type="number" 
              placeholder="Prelim Grade (0-100)" 
              value={prelim} 
              onChange={(e) => setPrelim(e.target.value)}
            />
            <input 
              className="input-field"
              type="number" 
              placeholder="Midterm Grade (0-100)" 
              value={midterm} 
              onChange={(e) => setMidterm(e.target.value)}
            />
            <input 
              className="input-field"
              type="number" 
              placeholder="Prefinal Grade (0-100)" 
              value={prefinal} 
              onChange={(e) => setPrefinal(e.target.value)}
            />
            <input 
              className="input-field"
              type="number" 
              placeholder="Final Grade (0-100)" 
              value={final} 
              onChange={(e) => setFinal(e.target.value)}
            />
          </div>
          <div>
            <button className="btn btn-primary" onClick={CalculateCourseGrade}>
              Calculate Course Grade
            </button>
            <button className="btn btn-secondary" onClick={clearCourseGradeInputs}>
              Clear
            </button>
          </div>
          {courseGrade !== null && (
            <div>
              <div className="result-box">
                <h1>Final Grade: {finalGrade}%</h1>
                <h1>Course Grade: {courseGrade}</h1>
              </div>
              <div className="input-group" style={{marginTop: '15px'}}>
                <input 
                  className="input-field"
                  type="text" 
                  placeholder="Course Name (to save)" 
                  value={calculatedCourseName} 
                  onChange={(e) => setCalculatedCourseName(e.target.value)}
                />
                <input 
                  className="input-field"
                  type="number" 
                  placeholder="Units (to save)" 
                  value={calculatedCourseUnits} 
                  onChange={(e) => setCalculatedCourseUnits(e.target.value)}
                />
              </div>
              <button className="btn btn-secondary" onClick={saveCourseGrade}>
                Save to List
              </button>
            </div>
          )}
          
          {tempCourseGrades.length > 0 && (
            <div className="course-list">
              <h3>📚 Calculated Courses ({tempCourseGrades.length}):</h3>
              {tempCourseGrades.map((course, index) => (
                <div key={index} className="course-item">
                  <strong>{course.name}</strong> • Grade: {course.grade} • Units: {course.units}
                </div>
              ))}
              <button className="btn btn-danger" onClick={clearTempCourseGrades} style={{marginTop: '10px'}}>
                Clear List
              </button>
            </div>
          )}
        </div>
        
        <hr className="divider" />
        
        <div className="calculator-section">
          <h2 className="section-title">GWA Calculator</h2>
          <div className="input-row">
            <input 
              className="input-field"
              type="text" 
              placeholder="Course Name" 
              value={inputCourseName} 
              onChange={(e) => setInputCourseName(e.target.value)}
            />
            <input 
              className="input-field"
              type="number" 
              placeholder="Grade (1.0-5.0)" 
              value={inputGrade} 
              onChange={(e) => setInputGrade(e.target.value)}
              step="0.25"
            />
            <input 
              className="input-field"
              type="number" 
              placeholder="Units" 
              value={inputUnits} 
              onChange={(e) => setInputUnits(e.target.value)}
            />
          </div>
          <div>
            <button className="btn btn-primary" onClick={addCourse}>
              Add Course
            </button>
            <button className="btn btn-danger" onClick={clearCourses}>
              Clear All
            </button>
          </div>
          
          {courses.length > 0 && (
            <div className="course-list">
              <h3>📚 Courses Added ({courses.length}):</h3>
              {courses.map((course, index) => (
                <div key={index} className="course-item">
                  <strong>{course.name}</strong> • Grade: {course.grade} • Units: {course.units}
                </div>
              ))}
            </div>
          )}
          
          {courses.length > 0 && (
            <button className="btn btn-primary" onClick={CalculatGWA}>
              Calculate GWA
            </button>
          )}
          {GWA !== null && (
            <div className="result-box">
              <h1>🎯 Your GWA: {GWA}</h1>
            </div>
          )}
          
          {scholarship !== null && (
            <div className={scholarship.eligible ? "scholarship-box scholarship-eligible" : "scholarship-box scholarship-not-eligible"}>
              <h2>🏆 Scholarship Status</h2>
              <h3>{scholarship.type}</h3>
              <p>{scholarship.message}</p>
              {scholarship.eligible && scholarship.discount !== "N/A" && (
                <div className="benefits">
                  <h4>📋 Benefits:</h4>
                  <ul>
                    <li>📜 Certificate of Recognition</li>
                    <li>💸 {scholarship.discount} tuition fee discount for next regular term</li>
                    <li>🎓 Academic distinction</li>
                  </ul>
                </div>
              )}
              {scholarship.eligible && scholarship.discount === "N/A" && (
                <div className="benefits">
                  <h4>📋 Benefits:</h4>
                  <ul>
                    <li>📜 Certificate of Recognition</li>
                    <li>🌟 Academic distinction for the term</li>
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
