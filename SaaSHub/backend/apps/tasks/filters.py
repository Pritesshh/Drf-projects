import django_filters
from django.db.models import Q

from .models import Task


class TaskFilter(django_filters.FilterSet):
    status = django_filters.MultipleChoiceFilter(choices=Task.Status.choices)
    priority = django_filters.MultipleChoiceFilter(choices=Task.Priority.choices)
    type = django_filters.MultipleChoiceFilter(choices=Task.Type.choices)
    assignee = django_filters.NumberFilter(field_name='assignee__id')
    assignee_email = django_filters.CharFilter(field_name='assignee__email', lookup_expr='iexact')
    reporter = django_filters.NumberFilter(field_name='reporter__id')
    project = django_filters.NumberFilter(field_name='project__id')
    labels = django_filters.CharFilter(method='filter_labels')
    due_date_from = django_filters.DateTimeFilter(field_name='due_date', lookup_expr='gte')
    due_date_to = django_filters.DateTimeFilter(field_name='due_date', lookup_expr='lte')
    created_from = django_filters.DateTimeFilter(field_name='created_at', lookup_expr='gte')
    created_to = django_filters.DateTimeFilter(field_name='created_at', lookup_expr='lte')
    is_blocked = django_filters.BooleanFilter()
    search = django_filters.CharFilter(method='filter_search')
    ordering = django_filters.OrderingFilter(
        fields=(
            ('created_at', 'created_at'),
            ('updated_at', 'updated_at'),
            ('due_date', 'due_date'),
            ('priority', 'priority'),
            ('order', 'order'),
            ('title', 'title'),
        ),
    )

    class Meta:
        model = Task
        fields = [
            'status', 'priority', 'type', 'assignee', 'assignee_email',
            'reporter', 'project', 'is_blocked',
        ]

    def filter_labels(self, queryset, name, value):
        return queryset.filter(labels__contains=[value])

    def filter_search(self, queryset, name, value):
        return queryset.filter(
            Q(title__icontains=value) | Q(description__icontains=value)
        )
