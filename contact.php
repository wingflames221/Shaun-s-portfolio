<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $name = htmlspecialchars($data['name']);
    $email = htmlspecialchars($data['email']);
    $subject = htmlspecialchars($data['subject']);
    $message = htmlspecialchars($data['message']);
    
    // Database configuration
    $host = 'localhost';
    $dbname = 'portfolio_db';
    $username = 'your_db_username';
    $password = 'your_db_password';
    
   const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus('sending');

  try {
    const response = await fetch('http://localhost/portfolio-api/contact.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();

    if (response.ok && data.success) {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } else {
      setStatus('error');
      console.error('Error:', data.message);
    }
  } catch (error) {
    console.error('Error:', error);
    setStatus('error');
  }
};