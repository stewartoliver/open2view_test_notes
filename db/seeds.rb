# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).

puts "🌱 Seeding demo data..."

# Create demo user account
demo_user = User.find_or_create_by!(email: 'demo@example.com') do |user|
  user.password = 'password123'
  user.password_confirmation = 'password123'
end

puts "✅ Created demo user: #{demo_user.email} (password: password123)"

personal_notes = [
  {
    title: "My Personal Goals",
    content: "1. Learn Ruby on Rails thoroughly\n2. Build a portfolio of web applications\n3. Contribute to open source projects\n4. Network with other developers\n5. Stay updated with latest web technologies",
    public: false
  },
  {
    title: "Interview Preparation Notes",
    content: "Key points to remember:\n- Explain MVC architecture clearly\n- Discuss RESTful API design principles\n- Mention experience with PostgreSQL and Redis\n- Highlight problem-solving approach\n- Show enthusiasm for learning new technologies",
    public: false
  },
  {
    title: "Project Ideas",
    content: "Future projects to build:\n- E-commerce platform with payment integration\n- Real-time chat application\n- Task management system with team collaboration\n- API for weather data aggregation\n- Social media dashboard",
    public: false
  }
]

public_notes = [
  {
    title: "Ruby on Rails Best Practices",
    content: "Here are some key best practices I've learned:\n\n1. **Convention over Configuration** - Rails conventions make development faster\n2. **DRY Principle** - Don't Repeat Yourself, use partials and helpers\n3. **Fat Models, Skinny Controllers** - Keep business logic in models\n4. **Strong Parameters** - Always whitelist parameters for security\n5. **Use Concerns** - Extract common functionality into concerns\n6. **Database Indexes** - Add indexes for frequently queried columns\n7. **Validation** - Always validate user input\n8. **Testing** - Write tests for critical functionality",
    public: true
  },
  {
    title: "Web Development Tips",
    content: "Essential tips for modern web development:\n\n- Use semantic HTML for better accessibility\n- Implement responsive design principles\n- Optimize images and assets for performance\n- Use CSS Grid and Flexbox for layouts\n- Implement proper error handling\n- Write clean, maintainable code\n- Document your code and APIs\n- Follow security best practices",
    public: true
  },
  {
    title: "Getting Started with Rails",
    content: "Quick start guide for Rails beginners:\n\n1. Install Ruby and Rails\n2. Create a new Rails app: `rails new myapp`\n3. Generate a model: `rails generate model Post title:string content:text`\n4. Run migrations: `rails db:migrate`\n5. Generate a controller: `rails generate controller Posts`\n6. Add routes in `config/routes.rb`\n7. Start the server: `rails server`\n\nRails makes web development fun and efficient!",
    public: true
  }
]

all_notes = personal_notes + public_notes

all_notes.each do |note_data|
  note = Note.find_or_create_by!(title: note_data[:title], user: demo_user) do |n|
    n.content = note_data[:content]
    n.public = note_data[:public]
  end
  
  visibility = note.public ? "public" : "private"
  puts "✅ Created #{visibility} note: #{note.title}"
end

puts "\n Seeding completed!"
puts "Demo account created:"
puts "   Email: demo@example.com"
puts "   Password: password123"
puts "\n Created #{personal_notes.length} private notes and #{public_notes.length} public notes"
puts "\nYou can now log in and explore the application!"
