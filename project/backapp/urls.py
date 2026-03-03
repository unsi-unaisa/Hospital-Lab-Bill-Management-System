from rest_framework.routers import DefaultRouter
from .views import *

router = DefaultRouter()
router.register("patients", PatientViewSet)
router.register("tests", LabTestViewSet)
router.register("bills", BillViewSet)
router.register("bill-items", BillItemViewSet)
router.register("payments", PaymentViewSet)

urlpatterns = router.urls

from django.urls import path
from .views import login_view

urlpatterns += [
    path('login/', login_view, name='login')
]



# from django.urls import path, include
# from rest_framework.routers import DefaultRouter
# from .views import (
#     PatientViewSet,
#     LabTestViewSet,
#     BillViewSet,
#     BillItemViewSet,
#     PaymentViewSet
# )

# router = DefaultRouter()
# router.register('patients', PatientViewSet)
# router.register('labtests', LabTestViewSet)
# router.register('bills', BillViewSet)
# router.register('bill-items', BillItemViewSet)
# router.register('payments', PaymentViewSet)

# urlpatterns = [
#     path('', include(router.urls)),
# ]
