from django.db import models


class Skill(models.Model):
    name = models.CharField(max_length=100, unique=True)
    category = models.CharField(
        max_length=50,
        choices=[
            ("frontend", "Frontend"),
            ("backend", "Backend"),
            ("ml", "Machine Learning"),
            ("tools", "Tools"),
            ("other", "Other"),
        ],
        default="other",
    )
    icon = models.CharField(max_length=50, blank=True, help_text="Icon identifier")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        db_table = "skills"
        ordering = ["order", "name"]

    def __str__(self):
        return self.name


class Project(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200, unique=True)
    category = models.CharField(
        max_length=50,
        choices=[
            ("full_stack", "Full Stack"),
            ("ml", "Machine Learning"),
            ("ai_saas", "AI SaaS"),
            ("react", "React Projects"),
        ],
    )
    short_description = models.CharField(max_length=300)
    description = models.TextField()
    architecture = models.TextField(blank=True)
    database_schema = models.TextField(blank=True)
    deployment = models.TextField(blank=True)
    challenges = models.JSONField(default=list, blank=True)
    features = models.JSONField(default=list, blank=True)
    tech_stack = models.ManyToManyField(Skill, blank=True, related_name="projects")
    github_url = models.URLField(blank=True)
    live_url = models.URLField(blank=True)
    image = models.ImageField(upload_to="projects/", blank=True, null=True)
    screenshots = models.JSONField(default=list, blank=True)
    year = models.CharField(max_length=4, blank=True)
    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "projects"
        ordering = ["-is_featured", "-created_at"]

    def __str__(self):
        return self.title


class ProjectAPI(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="apis")
    endpoint = models.CharField(max_length=300)
    method = models.CharField(max_length=10, default="GET")
    description = models.TextField(blank=True)

    class Meta:
        db_table = "project_apis"
        ordering = ["id"]

    def __str__(self):
        return f"{self.method} {self.endpoint}"
